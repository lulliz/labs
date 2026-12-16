(() => {
  'use strict';

  const BV = (window.BearValley = window.BearValley || {});

  const PYODIDE_SOURCES = [
    {
      script: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/pyodide.js',
      index: 'https://cdn.jsdelivr.net/pyodide/v0.27.5/full/'
    },
    {
      script: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js',
      index: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/'
    }
  ];

  const PYTHON_RUNNER_SRC = [
    'import sys, io, builtins, traceback',
    '',
    'def _run_solution(code_str, inputs_list):',
    '    buf = io.StringIO()',
    '    idx = 0',
    '    used_prompt = False',
    '    inputs = list(inputs_list)',
    '    def fake_input(prompt=""):',
    '        nonlocal idx, used_prompt',
    '        if prompt != "" and prompt is not None:',
    '            used_prompt = True',
    '            buf.write(str(prompt))',
    '        if idx >= len(inputs):',
    '            raise EOFError("Программа запросила больше строк ввода, чем есть в тесте.")',
    '        val = str(inputs[idx])',
    '        idx += 1',
    '        return val',
    '    old_stdout = sys.stdout',
    '    old_input = builtins.input',
    '    sys.stdout = buf',
    '    builtins.input = fake_input',
    '    ns = {"__name__": "__main__"}',
    '    try:',
    '        exec(compile(code_str, "<solution>", "exec"), ns)',
    '        return {"ok": True, "stdout": buf.getvalue(), "used_input_prompt": used_prompt}',
    '    except SyntaxError as e:',
    '        return {',
    '            "ok": False, "stdout": buf.getvalue(),',
    '            "used_input_prompt": used_prompt,',
    '            "err_type": type(e).__name__, "err_msg": str(e.msg),',
    '            "lineno": e.lineno or 0, "raw": traceback.format_exc()',
    '        }',
    '    except Exception as e:',
    '        tb_list = traceback.extract_tb(e.__traceback__)',
    '        lineno = 0',
    '        for frame in reversed(tb_list):',
    '            if frame.filename == "<solution>":',
    '                lineno = frame.lineno',
    '                break',
    '        return {',
    '            "ok": False, "stdout": buf.getvalue(),',
    '            "used_input_prompt": used_prompt,',
    '            "err_type": type(e).__name__, "err_msg": str(e),',
    '            "lineno": lineno, "raw": traceback.format_exc()',
    '        }',
    '    except BaseException as e:',
    '        return {',
    '            "ok": False, "stdout": buf.getvalue(),',
    '            "used_input_prompt": used_prompt,',
    '            "err_type": type(e).__name__, "err_msg": str(e) or type(e).__name__,',
    '            "lineno": 0, "raw": traceback.format_exc()',
    '        }',
    '    finally:',
    '        sys.stdout = old_stdout',
    '        builtins.input = old_input'
  ].join('\n');

  const DEFAULT_TIMEOUT_MS = 2500;

  let statusCb = null;
  let ready = false;
  let mode = 'none'; // 'worker' | 'main' | 'none'

  // Worker state
  let worker = null;
  let workerBlobUrl = null;
  let nextReqId = 1;
  const pendingJobs = new Map();

  // Main-thread fallback state
  let mainRuntime = null;
  let mainRunFn = null;

  function setStatus(state, text) {
    if (typeof statusCb === 'function') statusCb(state, text);
  }

  function buildWorkerSource() {
    return `
      const SOURCES = ${JSON.stringify(PYODIDE_SOURCES)};
      const RUNNER_SRC = ${JSON.stringify(PYTHON_RUNNER_SRC)};
      let pyodide = null;
      let runFn = null;

      async function boot() {
        let lastErr = '';
        for (const src of SOURCES) {
          try {
            importScripts(src.script);
            if (typeof loadPyodide === 'undefined') continue;
            pyodide = await loadPyodide({ indexURL: src.index });
            await pyodide.runPythonAsync(RUNNER_SRC);
            runFn = pyodide.globals.get('_run_solution');
            self.postMessage({ type: 'ready' });
            return;
          } catch (err) {
            lastErr = String(err && err.message ? err.message : err);
          }
        }
        self.postMessage({ type: 'boot-error', error: lastErr || 'Не удалось загрузить Pyodide' });
      }

      self.onmessage = (event) => {
        const msg = event.data;
        if (!msg || msg.type !== 'run') return;
        if (!runFn) {
          self.postMessage({
            type: 'result',
            id: msg.id,
            result: {
              ok: false,
              err_type: 'Ожидание',
              err_msg: 'Лесная мастерская ещё готовится, подожди пару секунд.',
              lineno: 0
            }
          });
          return;
        }
        let pyIn = null;
        let proxy = null;
        try {
          pyIn = pyodide.toPy(msg.inputs);
          proxy = runFn(msg.code, pyIn);
          const result = proxy.toJs({ dict_converter: Object.fromEntries });
          self.postMessage({ type: 'result', id: msg.id, result });
        } catch (err) {
          self.postMessage({
            type: 'result',
            id: msg.id,
            result: {
              ok: false,
              err_type: 'RuntimeError',
              err_msg: String(err && err.message ? err.message : err),
              lineno: 0
            }
          });
        } finally {
          if (proxy) { try { proxy.destroy(); } catch {} }
          if (pyIn) { try { pyIn.destroy(); } catch {} }
        }
      };

      boot();
    `;
  }

  function cleanupWorker() {
    if (worker) {
      try { worker.terminate(); } catch {}
      worker = null;
    }
    if (workerBlobUrl) {
      try { URL.revokeObjectURL(workerBlobUrl); } catch {}
      workerBlobUrl = null;
    }
    for (const [, job] of pendingJobs) {
      clearTimeout(job.timer);
      job.resolve({
        ok: false,
        err_type: 'TimeoutError',
        err_msg: 'Выполнение прервано: движок перезапускается.',
        lineno: 0
      });
    }
    pendingJobs.clear();
  }

  function startWorker() {
    return new Promise((resolve) => {
      cleanupWorker();
      ready = false;

      if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
        resolve(false);
        return;
      }

      let settled = false;
      const done = (ok) => {
        if (!settled) {
          settled = true;
          resolve(ok);
        }
      };

      try {
        const blob = new Blob([buildWorkerSource()], { type: 'application/javascript' });
        workerBlobUrl = URL.createObjectURL(blob);
        worker = new Worker(workerBlobUrl);
      } catch {
        cleanupWorker();
        done(false);
        return;
      }

      worker.onmessage = (event) => {
        const msg = event.data;
        if (!msg) return;
        if (msg.type === 'ready') {
          mode = 'worker';
          ready = true;
          setStatus('ready', 'Готово к проверке');
          done(true);
        } else if (msg.type === 'boot-error') {
          cleanupWorker();
          done(false);
        } else if (msg.type === 'result') {
          const job = pendingJobs.get(msg.id);
          if (job) {
            clearTimeout(job.timer);
            pendingJobs.delete(msg.id);
            job.resolve(msg.result);
          }
        }
      };

      worker.onerror = () => {
        if (!settled) {
          cleanupWorker();
          done(false);
        }
      };
    });
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = true;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function initMainThreadFallback() {
    for (const src of PYODIDE_SOURCES) {
      try {
        await loadScript(src.script);
        if (typeof window.loadPyodide === 'undefined') continue;
        mainRuntime = await window.loadPyodide({ indexURL: src.index });
        await mainRuntime.runPythonAsync(PYTHON_RUNNER_SRC);
        mainRunFn = mainRuntime.globals.get('_run_solution');
        mode = 'main';
        ready = true;
        setStatus('ready', 'Готово к проверке');
        return true;
      } catch {}
    }
    return false;
  }

  async function init(onStatus) {
    statusCb = onStatus;
    setStatus('loading', 'Подготовка лесной мастерской...');

    const workerOk = await startWorker();
    if (workerOk) return true;

    const mainOk = await initMainThreadFallback();
    if (mainOk) return true;

    ready = false;
    mode = 'none';
    setStatus('error', 'Не удалось подключить проверку');
    return false;
  }

  function runInWorker(code, inputs, timeoutMs) {
    return new Promise((resolve) => {
      if (!worker || !ready) {
        resolve({
          ok: false,
          err_type: 'Ожидание',
          err_msg: 'Лесная мастерская ещё готовится, подожди пару секунд.',
          lineno: 0
        });
        return;
      }

      const id = nextReqId++;
      const timer = setTimeout(() => {
        pendingJobs.delete(id);
        setStatus('loading', 'Перезапуск после долгой работы...');
        cleanupWorker();
        startWorker().then((ok) => {
          if (!ok) setStatus('error', 'Не удалось переподключить проверку');
        });
        resolve({
          ok: false,
          err_type: 'TimeoutError',
          err_msg: `Программа выполнялась дольше ${(timeoutMs / 1000).toFixed(1)} сек и была остановлена. Возможно, в коде бесконечный цикл.`,
          lineno: 0
        });
      }, timeoutMs);

      pendingJobs.set(id, { resolve, timer });
      worker.postMessage({ type: 'run', id, code, inputs });
    });
  }

  async function runInMainThread(code, inputs) {
    let pyIn = null;
    let proxy = null;
    try {
      pyIn = mainRuntime.toPy(inputs);
      proxy = mainRunFn(code, pyIn);
      return proxy.toJs({ dict_converter: Object.fromEntries });
    } catch (err) {
      return {
        ok: false,
        err_type: 'RuntimeError',
        err_msg: String(err && err.message ? err.message : err),
        lineno: 0
      };
    } finally {
      if (proxy) { try { proxy.destroy(); } catch {} }
      if (pyIn) { try { pyIn.destroy(); } catch {} }
    }
  }

  async function runCode(code, inputs, timeoutMs = DEFAULT_TIMEOUT_MS) {
    if (!ready) {
      return {
        ok: false,
        err_type: 'Ожидание',
        err_msg: 'Лесная мастерская ещё готовится, подожди пару секунд.',
        lineno: 0
      };
    }
    if (!String(code || '').trim()) {
      return {
        ok: false,
        err_type: 'Пусто',
        err_msg: 'Редактор пуст — напиши решение перед проверкой.',
        lineno: 0
      };
    }
    if (mode === 'worker') {
      return runInWorker(code, inputs, timeoutMs);
    }
    return runInMainThread(code, inputs);
  }

  function getErrorGuidance(errType) {
    const tips = {
      SyntaxError: [
        'Синтаксическая ошибка в записи кода.',
        'Проверь кавычки, закрытые скобки и двоеточие (:) в конце строк с if / elif / else.'
      ],
      IndentationError: [
        'Неправильные отступы в начале строки.',
        'После if/elif/else нажимай Tab и следи, чтобы строки одного блока были на одном уровне.'
      ],
      TabError: [
        'Смешаны пробелы и символы табуляции в отступах.',
        'Используй одинаковые отступы (по 4 пробела) во всей программе.'
      ],
      NameError: [
        'Используется неизвестное имя переменной или функции.',
        'Проверь, нет ли опечатки в названии переменной или команды (print, input, int).'
      ],
      ValueError: [
        'Неподходящее значение для преобразования.',
        'Возможно, int() получил текст вместо числа — проверь порядок input() в условии.'
      ],
      TypeError: [
        'Несовместимые типы данных.',
        'Нельзя складывать текст и число через +. Используй f-строки или запятую в print().'
      ],
      IndexError: [
        'Обращение к несуществующему символу строки.',
        'Проверь индексы [0] и [-1] и убедись, что строка не пустая.'
      ],
      EOFError: [
        'Слишком много вызовов input().',
        'Посчитай, сколько строк входных данных в условии задачи, и убери лишний input().'
      ],
      ZeroDivisionError: [
        'Деление на ноль.',
        'Проверь делитель в выражении.'
      ],
      TimeoutError: [
        'Программа работала слишком долго.',
        'Проверь, нет ли бесконечного цикла (while) или лишнего повторения.'
      ],
      SystemExit: [
        'Программа была остановлена командой exit() или quit().',
        'Убери exit()/quit() — в задачах программа должна завершаться сама.'
      ],
      Ожидание: [
        'Движок проверки ещё загружается.',
        'Подожди, пока индикатор вверху станет зелёным «Готово к проверке».'
      ],
      Пусто: [
        'Редактор решения пуст.',
        'Напиши код на Python и снова нажми «Проверить решение».'
      ]
    };
    return tips[errType] || ['Ошибка при выполнении программы.', 'Проверь указанную строку кода.'];
  }

  BV.engine = {
    init,
    runCode,
    isReady: () => ready,
    getErrorGuidance
  };
})();
