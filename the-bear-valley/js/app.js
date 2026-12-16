(() => {
  'use strict';

  const BV = (window.BearValley = window.BearValley || {});
  const TASKS = BV.TASKS;
  const engine = BV.engine;
  const stage = BV.stage;

  const CODE_KEY = 'hv-flat-code-';
  const SOLVED_KEY = 'hv-flat-solved';
  const EARLY_ABORT_ERRORS = new Set(['SyntaxError', 'IndentationError', 'TabError', 'TimeoutError', 'Ожидание', 'Пусто']);

  let solvedSet = new Set();
  try {
    const arr = JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]');
    if (Array.isArray(arr)) solvedSet = new Set(arr);
  } catch {}

  let currentTaskId = 1;
  let activeChapters = [];
  let chapterTimer = null;
  let isRunning = false;
  let resetConfirmTimer = null;
  let resetProgressConfirmTimer = null;
  let toastTimer = null;

  const els = {
    engineStatus: document.getElementById('engine-status'),
    engineStatusText: document.getElementById('engine-status-text'),
    headerProgressText: document.getElementById('header-progress-text'),
    headerProgressFill: document.getElementById('header-progress-fill'),
    navClasswork: document.getElementById('nav-classwork'),
    navAssembly: document.getElementById('nav-assembly'),
    navExpert: document.getElementById('nav-expert'),
    btnResetProgress: document.getElementById('btn-reset-progress'),
    resetProgressLabel: document.getElementById('reset-progress-label'),
    taskKicker: document.getElementById('task-kicker'),
    taskTitle: document.getElementById('task-title'),
    dynamicCallout: document.getElementById('dynamic-callout'),
    dynamicCalloutBody: document.getElementById('dynamic-callout-body'),
    briefBody: document.getElementById('brief-body'),
    shortcutHint: document.getElementById('shortcut-hint'),
    editor: document.getElementById('code-editor'),
    lineNumbers: document.getElementById('line-numbers'),
    activeLineHl: document.getElementById('active-line-hl'),
    btnResetCode: document.getElementById('btn-reset-code'),
    resetCodeLabel: document.getElementById('reset-code-label'),
    btnRunTests: document.getElementById('btn-run-tests'),
    btnRunLabel: document.getElementById('btn-run-label'),
    tabTests: document.getElementById('tab-tests'),
    tabTestsBadge: document.getElementById('tab-tests-badge'),
    tabCustom: document.getElementById('tab-custom'),
    panelTests: document.getElementById('panel-tests'),
    panelCustom: document.getElementById('panel-custom'),
    emptyTestsHint: document.getElementById('empty-tests-hint'),
    customInput: document.getElementById('custom-input'),
    btnRunCustom: document.getElementById('btn-run-custom'),
    btnCustomLabel: document.getElementById('btn-custom-label'),
    customOutputSlot: document.getElementById('custom-output-slot'),
    testsSummarySlot: document.getElementById('tests-summary-slot'),
    testsErrorSlot: document.getElementById('tests-error-slot'),
    testsList: document.getElementById('tests-list'),
    gameCanvas: document.getElementById('game-canvas'),
    hudName: document.getElementById('hud-name'),
    hudBadge: document.getElementById('hud-badge'),
    hudEnergy: document.getElementById('hud-energy'),
    hudEnergyBar: document.getElementById('hud-energy-bar'),
    hudBerries: document.getElementById('hud-berries'),
    stageSpeech: document.getElementById('stage-speech'),
    speechText: document.getElementById('speech-text'),
    stepper: document.getElementById('stepper'),
    stepperTitle: document.getElementById('stepper-title'),
    stepperList: document.getElementById('stepper-list'),
    btnReplay: document.getElementById('btn-replay'),
    lmsBanner: document.getElementById('lms-banner'),
    btnCopyLms: document.getElementById('btn-copy-lms'),
    copyLmsLabel: document.getElementById('copy-lms-label'),
    btnNextTask: document.getElementById('btn-next-task'),
    nextTaskLabel: document.getElementById('next-task-label'),
    toast: document.getElementById('toast')
  };

  /* ---------------------------------------------------------------------
     Helpers
     --------------------------------------------------------------------- */
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normalizeLines(str) {
    const lines = String(str || '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .split('\n')
      .map((l) => l.replace(/[ \t]+$/g, ''));
    while (lines.length && lines[lines.length - 1] === '') lines.pop();
    return lines;
  }

  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2600);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {}
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-9999px';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch {}
    ta.remove();
    return ok;
  }

  function switchOutputTab(tab) {
    const isTests = tab === 'tests';
    els.tabTests.classList.toggle('active', isTests);
    els.tabTests.setAttribute('aria-selected', String(isTests));
    els.panelTests.hidden = !isTests;

    els.tabCustom.classList.toggle('active', !isTests);
    els.tabCustom.setAttribute('aria-selected', String(!isTests));
    els.panelCustom.hidden = isTests;
  }

  function isTaskUnlocked(id) {
    if (solvedSet.has(id)) return true;
    if (id === 1) return true;
    if (id === 2) return solvedSet.has(1);
    if (id === 3) return solvedSet.has(2);
    if (id === 4) return solvedSet.has(3);
    if (id === 5) return solvedSet.has(4);
    if (id === 6 || id === 7) return solvedSet.has(1) && solvedSet.has(2) && solvedSet.has(3) && solvedSet.has(4);
    if (id === 8) return solvedSet.has(5) && (solvedSet.has(6) || solvedSet.has(7));
    if (id === 9) return solvedSet.has(8);
    return false;
  }

  function getNextTargetTask(id) {
    if (solvedSet.size >= TASKS.length) return null;
    const nextSequential = TASKS.find((t) => t.id === id + 1);
    if (nextSequential && isTaskUnlocked(nextSequential.id) && !solvedSet.has(nextSequential.id)) {
      return { task: nextSequential, label: 'Следующая задача' };
    }
    const firstUnsolved = TASKS.find((t) => t.id !== id && isTaskUnlocked(t.id) && !solvedSet.has(t.id));
    if (firstUnsolved) {
      return { task: firstUnsolved, label: `Перейти к задаче ${firstUnsolved.code}` };
    }
    return null;
  }

  function updateNextTaskButton() {
    const target = getNextTargetTask(currentTaskId);
    if (!target) {
      els.btnNextTask.hidden = true;
      els.btnNextTask.dataset.targetId = '';
      return;
    }
    els.btnNextTask.hidden = false;
    els.btnNextTask.dataset.targetId = String(target.task.id);
    els.nextTaskLabel.textContent = target.label;
  }

  function renderErrorCard(res) {
    const [msg, tip] = engine.getErrorGuidance(res.err_type);
    const lineLabel = res.lineno ? `Строка ${res.lineno}` : 'Ошибка запуска';
    const rawDetail = res.err_msg || res.raw || '';
    return `
      <div class="error-card">
        <div class="error-card-head">
          <span class="err-type-badge">${escapeHtml(res.err_type || 'Ошибка')}</span>
          <span class="err-line-badge">${escapeHtml(lineLabel)}</span>
        </div>
        <p class="err-msg">${escapeHtml(msg)}</p>
        <p class="err-tip">${escapeHtml(tip)}</p>
        ${rawDetail ? `
          <details class="err-raw">
            <summary>Подробности ошибки</summary>
            <pre>${escapeHtml(rawDetail)}</pre>
          </details>
        ` : ''}
      </div>
    `;
  }

  function hasMixedCyrillicLatin(expectedLines, actualLines) {
    const lookalikeLatin = /[ABCEHKMOPTXaceopxy]/;
    const cyrillic = /[А-Яа-яЁё]/;
    for (let i = 0; i < Math.max(expectedLines.length, actualLines.length); i++) {
      const exp = expectedLines[i] || '';
      const act = actualLines[i] || '';
      if (exp !== act && cyrillic.test(exp) && cyrillic.test(act) && lookalikeLatin.test(act)) {
        return true;
      }
    }
    return false;
  }

  function highlightLineDiff(exp, act) {
    if (exp === act) {
      return {
        expHtml: escapeHtml(exp),
        actHtml: escapeHtml(act)
      };
    }
    let prefix = 0;
    const minLen = Math.min(exp.length, act.length);
    while (prefix < minLen && exp[prefix] === act[prefix]) prefix++;

    let suffix = 0;
    while (
      suffix < minLen - prefix &&
      exp[exp.length - 1 - suffix] === act[act.length - 1 - suffix]
    ) {
      suffix++;
    }

    const expMid = exp.slice(prefix, exp.length - suffix);
    const actMid = act.slice(prefix, act.length - suffix);
    const formatMid = (s) => escapeHtml(s).replace(/ /g, '·');

    const expHtml =
      escapeHtml(exp.slice(0, prefix)) +
      (expMid ? `<span class="diff-char-exp">${formatMid(expMid)}</span>` : '') +
      escapeHtml(exp.slice(exp.length - suffix));

    const actHtml =
      escapeHtml(act.slice(0, prefix)) +
      (actMid ? `<span class="diff-char-bad">${formatMid(actMid)}</span>` : '') +
      escapeHtml(act.slice(act.length - suffix));

    return { expHtml, actHtml };
  }

  /* ---------------------------------------------------------------------
     Editor Helpers (Undo-safe Tab / Shift+Tab / Enter Auto-Indent)
     --------------------------------------------------------------------- */
  function saveCurrentCode() {
    try { localStorage.setItem(CODE_KEY + currentTaskId, els.editor.value); } catch {}
  }

  function updateEditorMetrics() {
    const val = els.editor.value;
    const count = Math.max(1, val.split('\n').length);
    els.lineNumbers.innerHTML = Array.from({ length: count }, (_, i) => i + 1).join('<br>');
    const pos = els.editor.selectionStart || 0;
    const lineIdx = val.slice(0, pos).split('\n').length - 1;
    els.activeLineHl.style.top = `${12 + lineIdx * 21 - els.editor.scrollTop}px`;
  }

  function replaceEditorRange(start, end, replacement, selectStart, selectEnd) {
    els.editor.focus();
    els.editor.setSelectionRange(start, end);
    let inserted = false;
    try {
      inserted = document.execCommand('insertText', false, replacement);
    } catch {}
    if (!inserted) {
      els.editor.setRangeText(replacement, start, end, 'end');
    }
    if (selectStart !== undefined && selectEnd !== undefined) {
      els.editor.setSelectionRange(selectStart, selectEnd);
    }
    updateEditorMetrics();
    saveCurrentCode();
    els.lmsBanner.hidden = true;
  }

  function clearResetConfirm() {
    if (resetConfirmTimer) {
      clearTimeout(resetConfirmTimer);
      resetConfirmTimer = null;
    }
    els.btnResetCode.classList.remove('confirming');
    els.resetCodeLabel.textContent = 'Очистить';
  }

  els.editor.addEventListener('input', () => {
    updateEditorMetrics();
    saveCurrentCode();
    els.lmsBanner.hidden = true;
    clearResetConfirm();
  });
  els.editor.addEventListener('click', updateEditorMetrics);
  els.editor.addEventListener('keyup', updateEditorMetrics);
  els.editor.addEventListener('scroll', () => {
    els.lineNumbers.scrollTop = els.editor.scrollTop;
    updateEditorMetrics();
  });

  els.editor.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!isRunning) els.btnRunTests.click();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const val = els.editor.value;
      const s = els.editor.selectionStart;
      const end = els.editor.selectionEnd;
      const isMultiLine = val.slice(s, end).includes('\n');

      if (e.shiftKey) {
        const blockStart = val.lastIndexOf('\n', s - 1) + 1;
        let blockEnd = val.indexOf('\n', end);
        if (blockEnd === -1) blockEnd = val.length;
        const lines = val.slice(blockStart, blockEnd).split('\n');
        let firstRemoved = 0;
        let totalRemoved = 0;
        const nextLines = lines.map((line, idx) => {
          let rem = 0;
          if (line.startsWith('    ')) rem = 4;
          else if (line.startsWith('\t')) rem = 1;
          else {
            const m = line.match(/^ {1,3}/);
            if (m) rem = m[0].length;
          }
          if (idx === 0) firstRemoved = rem;
          totalRemoved += rem;
          return line.slice(rem);
        });
        if (totalRemoved > 0) {
          const newS = Math.max(blockStart, s - firstRemoved);
          const newEnd = Math.max(newS, end - totalRemoved);
          replaceEditorRange(blockStart, blockEnd, nextLines.join('\n'), newS, newEnd);
        }
      } else if (isMultiLine) {
        const blockStart = val.lastIndexOf('\n', s - 1) + 1;
        let blockEnd = val.indexOf('\n', end);
        if (blockEnd === -1) blockEnd = val.length;
        const lines = val.slice(blockStart, blockEnd).split('\n');
        const nextBlock = lines.map((line) => '    ' + line).join('\n');
        replaceEditorRange(blockStart, blockEnd, nextBlock, s + 4, end + 4 * lines.length);
      } else {
        replaceEditorRange(s, end, '    ', s + 4, s + 4);
      }
      return;
    }

    if (e.key === 'Enter' && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      const val = els.editor.value;
      const s = els.editor.selectionStart;
      const end = els.editor.selectionEnd;
      const lineStart = val.lastIndexOf('\n', s - 1) + 1;
      const beforeCaret = val.slice(lineStart, s);
      const indentMatch = beforeCaret.match(/^[ \t]*/);
      let indent = indentMatch ? indentMatch[0] : '';
      if (beforeCaret.trimEnd().endsWith(':')) {
        indent += '    ';
      }
      const insert = '\n' + indent;
      replaceEditorRange(s, end, insert, s + insert.length, s + insert.length);
    }
  });

  /* ---------------------------------------------------------------------
     Sidebar & Chapters
     --------------------------------------------------------------------- */
  function renderSidebar() {
    els.navClasswork.innerHTML = '';
    els.navAssembly.innerHTML = '';
    els.navExpert.innerHTML = '';

    TASKS.forEach((t) => {
      const solved = solvedSet.has(t.id);
      const unlocked = isTaskUnlocked(t.id);

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'task-item'
        + (t.id === currentTaskId ? ' active' : '')
        + (solved ? ' solved' : '')
        + (!unlocked ? ' locked' : '');
      if (!unlocked) btn.setAttribute('aria-disabled', 'true');
      if (t.id === currentTaskId) btn.setAttribute('aria-current', 'page');

      const iconHtml = solved
        ? '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'
        : (!unlocked
          ? '<svg class="ico ico-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
          : t.code);

      let subText = '';
      if (solved) subText = 'Выполнено';
      else if (!unlocked) subText = t.unlockHint;
      else if (t.id === 6) subText = 'Объединяет задачи 01–04';
      else if (t.id === 7) subText = 'Включает ещё и задачу 05';
      else subText = 'Открыта';

      btn.innerHTML = `
        <span class="task-badge-num">${iconHtml}</span>
        <span class="task-item-body">
          <span class="task-item-name">${escapeHtml(t.shortTitle)}</span>
          <span class="task-item-sub">${escapeHtml(subText)}</span>
        </span>
      `;

      btn.addEventListener('click', () => {
        if (!unlocked) {
          btn.classList.remove('shake');
          void btn.offsetWidth;
          btn.classList.add('shake');
          showToast(`Задача «${t.shortTitle}» откроется: ${t.unlockHint.toLowerCase()}.`);
          return;
        }
        selectTask(t.id);
      });

      const target = t.navGroup === 'assembly'
        ? els.navAssembly
        : (t.navGroup === 'expert' ? els.navExpert : els.navClasswork);
      target.appendChild(btn);
    });

    els.headerProgressText.textContent = `Выполнено ${solvedSet.size} из ${TASKS.length}`;
    els.headerProgressFill.style.width = `${Math.round((solvedSet.size / TASKS.length) * 100)}%`;
  }

  function stopChapters() {
    if (chapterTimer) {
      clearInterval(chapterTimer);
      chapterTimer = null;
    }
  }

  function applyChapter(ch) {
    stage.setScene(ch);
    els.hudName.textContent = ch.name || 'Мишка';
    els.hudBadge.textContent = ch.badgeHud || '—';
    const targetE = ch.energy ?? 50;
    els.hudEnergyBar.style.width = `${Math.min(100, Math.max(5, targetE))}%`;
    els.hudBerries.textContent = String(ch.berries ?? 0);
    els.stageSpeech.classList.remove('err');
    els.speechText.textContent = ch.speech;
  }

  function playChapters(chapters, titleSuffix) {
    stopChapters();
    activeChapters = chapters;
    if (!chapters.length) return;
    els.stepperTitle.textContent = titleSuffix
      ? `Главы приключения · ${titleSuffix}`
      : 'Главы приключения';

    let idx = 0;
    const renderSteps = (active) => {
      if (chapters.length <= 1) {
        els.stepper.hidden = true;
        return;
      }
      els.stepper.hidden = false;
      els.stepperList.innerHTML = '';
      chapters.forEach((c, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'step-btn' + (i === active ? ' active' : '');
        b.textContent = c.label;
        b.addEventListener('click', () => {
          stopChapters();
          applyChapter(chapters[i]);
          renderSteps(i);
        });
        els.stepperList.appendChild(b);
      });
    };

    applyChapter(chapters[0]);
    renderSteps(0);
    if (chapters.length > 1) {
      chapterTimer = setInterval(() => {
        idx++;
        if (idx >= chapters.length) {
          stopChapters();
          return;
        }
        applyChapter(chapters[idx]);
        renderSteps(idx);
      }, 1500);
    }
  }

  function selectTask(id) {
    stopChapters();
    clearResetConfirm();
    currentTaskId = id;
    const task = TASKS.find((t) => t.id === id);

    const groupLabel = task.navGroup === 'expert'
      ? 'Эксперт'
      : (task.navGroup === 'assembly' ? 'Сборка приключения' : 'Классная работа');
    els.taskKicker.textContent = `${groupLabel} · Задача ${task.code}`;
    els.taskKicker.className = 'task-kicker' + (task.navGroup === 'expert' ? ' expert' : '');
    els.taskTitle.textContent = task.title;

    const exHtml = task.examples.map((ex, i) => `
      <div class="examples-grid">
        <div class="ex-box">
          <div class="ex-head">
            <span class="ex-label">Ввод ${i + 1}</span>
            <span class="ex-head-actions">
              <button type="button" class="ex-copy-btn" data-try-idx="${i}" title="Подставить в «Свой запуск»">Пробовать</button>
              <button type="button" class="ex-copy-btn" data-copy-idx="${i}">Копировать</button>
            </span>
          </div>
          <pre>${escapeHtml(ex.input)}</pre>
        </div>
        <div class="ex-box">
          <div class="ex-head"><span class="ex-label">Вывод ${i + 1}</span></div>
          <pre>${escapeHtml(ex.output)}</pre>
        </div>
      </div>
    `).join('');

    els.briefBody.innerHTML = `${task.briefHtml}<div class="examples-wrap">${exHtml}</div>`;

    els.briefBody.querySelectorAll('[data-copy-idx]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.copyIdx);
        const ok = await copyToClipboard(task.examples[idx].input);
        if (ok) {
          btn.textContent = 'Скопировано';
          setTimeout(() => { btn.textContent = 'Копировать'; }, 1600);
        } else {
          showToast('Не удалось скопировать в буфер обмена.');
        }
      });
    });

    els.briefBody.querySelectorAll('[data-try-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.tryIdx);
        switchOutputTab('custom');
        els.customInput.value = task.examples[idx].input;
        els.customInput.focus();
      });
    });

    if (id === 7 && !solvedSet.has(5)) {
      els.dynamicCallout.hidden = false;
      els.dynamicCalloutBody.innerHTML = `
        <div>Эта сборка объединяет все 5 задач классной работы, включая задачу 05 «Ягодная поляна».</div>
        <button type="button" class="callout-btn" id="jump-task-5">Перейти к задаче 05</button>
      `;
      document.getElementById('jump-task-5').addEventListener('click', () => selectTask(5));
    } else {
      els.dynamicCallout.hidden = true;
    }

    let saved = '';
    try { saved = localStorage.getItem(CODE_KEY + id) || ''; } catch {}
    els.editor.value = saved;
    els.customInput.value = task.examples[0] ? task.examples[0].input : '';
    els.customOutputSlot.innerHTML = '';
    updateEditorMetrics();
    renderSidebar();

    els.stepper.hidden = true;
    els.lmsBanner.hidden = !(solvedSet.has(id) && saved.trim().length > 0);
    updateNextTaskButton();
    els.tabTestsBadge.hidden = true;
    els.emptyTestsHint.hidden = false;
    els.testsSummarySlot.innerHTML = '';
    els.testsErrorSlot.innerHTML = '';
    els.testsList.innerHTML = '';
    switchOutputTab('tests');

    const locMap = { 1: 'honey', 2: 'badge', 3: 'fork', 4: 'owl', 5: 'glade', 6: 'honey', 7: 'honey', 8: 'expert', 9: 'honey' };
    applyChapter({
      location: locMap[id] || 'honey',
      mood: 'idle',
      name: 'Мишка',
      energy: 50,
      berries: 0,
      badge1: '?',
      badge2: '',
      badgeHud: '—',
      speech: `Задача ${task.code}: «${task.shortTitle}». Напиши решение и нажми «Проверить решение».`
    });
  }

  /* ---------------------------------------------------------------------
     Run Tests & Custom Run
     --------------------------------------------------------------------- */
  function setRunningState(running) {
    isRunning = running;
    els.btnRunTests.disabled = running;
    els.btnRunCustom.disabled = running;
    els.btnRunLabel.textContent = running ? 'Проверяем...' : 'Проверить решение';
    els.btnCustomLabel.textContent = running ? 'Запуск...' : 'Запустить';
  }

  els.btnRunTests.addEventListener('click', async () => {
    if (isRunning) return;
    switchOutputTab('tests');
    const task = TASKS.find((t) => t.id === currentTaskId);
    const code = els.editor.value;

    els.emptyTestsHint.hidden = true;
    els.tabTestsBadge.hidden = true;
    els.testsSummarySlot.innerHTML = '';
    els.testsErrorSlot.innerHTML = '';
    els.testsList.innerHTML = '';

    if (!engine.isReady()) {
      els.testsErrorSlot.innerHTML = renderErrorCard({
        err_type: 'Ожидание',
        err_msg: 'Лесная мастерская ещё загружается, подожди пару секунд.',
        lineno: 0
      });
      return;
    }

    if (!code.trim()) {
      els.testsErrorSlot.innerHTML = renderErrorCard({
        err_type: 'Пусто',
        err_msg: 'Редактор пуст — напиши решение перед проверкой.',
        lineno: 0
      });
      return;
    }

    setRunningState(true);
    try {
      let passedCount = 0;
      let firstPassLines = null;
      let firstPassName = '';
      let fatalError = null;
      let abortedEarly = false;

      for (const test of task.tests) {
        const res = await engine.runCode(code, test.input);
        if (!res.ok) {
          if (!fatalError) fatalError = res;
          if (EARLY_ABORT_ERRORS.has(res.err_type)) {
            abortedEarly = true;
            break;
          }
          const row = document.createElement('details');
          row.className = 'test-row fail';
          row.innerHTML = `
            <summary>
              <span class="test-row-left">${escapeHtml(test.name)}</span>
              <span class="test-pill">Ошибка</span>
            </summary>
            <div class="test-row-body"><div class="hidden-note">Исправь ошибку в карточке выше и проверь снова.</div></div>
          `;
          els.testsList.appendChild(row);
          continue;
        }

        const actual = normalizeLines(res.stdout);
        const expected = test.expected;
        const isMatch = actual.length === expected.length && actual.every((l, i) => l === expected[i]);
        const row = document.createElement('details');

        if (isMatch) {
          passedCount++;
          if (!firstPassLines) {
            firstPassLines = actual;
            firstPassName = test.name;
          }
          row.className = 'test-row pass';
          row.innerHTML = `
            <summary>
              <span class="test-row-left">${escapeHtml(test.name)}</span>
              <span class="test-row-right">
                ${test.open ? '<button type="button" class="test-play-btn">На сцену</button>' : ''}
                <span class="test-pill">Пройден</span>
              </span>
            </summary>
            <div class="test-row-body">
              ${test.open
                ? `<div class="test-input-chip">Ввод: ${escapeHtml(test.input.join(' / '))}</div>`
                : '<div class="hidden-note">Скрытая проверка пройдена.</div>'}
            </div>
          `;
          if (test.open) {
            const playBtn = row.querySelector('.test-play-btn');
            playBtn.addEventListener('click', (e) => {
              e.preventDefault();
              e.stopPropagation();
              playChapters(stage.buildChaptersFromStdout(currentTaskId, actual), test.name);
            });
          }
        } else {
          row.className = 'test-row fail';
          if (test.open) {
            row.open = true;
            const maxLen = Math.max(expected.length, actual.length);
            let expHtml = '';
            let actHtml = '';
            for (let i = 0; i < maxLen; i++) {
              const hasExp = i < expected.length;
              const hasAct = i < actual.length;
              if (hasExp && hasAct) {
                const eq = expected[i] === actual[i];
                const diff = highlightLineDiff(expected[i], actual[i]);
                expHtml += `<div class="diff-line ${eq ? 'ok' : 'exp'}">${diff.expHtml}</div>`;
                actHtml += `<div class="diff-line ${eq ? 'ok' : 'bad'}">${diff.actHtml}</div>`;
              } else {
                const eL = hasExp ? escapeHtml(expected[i]) : '(нет строки)';
                const aL = hasAct ? escapeHtml(actual[i]) : '(нет строки)';
                expHtml += `<div class="diff-line exp">${eL}</div>`;
                actHtml += `<div class="diff-line bad">${aL}</div>`;
              }
            }

            const hints = [];
            if (res.used_input_prompt) {
              hints.push('Внутри <code>input(...)</code> написан текст-подсказка — он попадает в вывод программы. Для проверки и LMS используй пустой <code>input()</code>.');
            }
            if (hasMixedCyrillicLatin(expected, actual)) {
              hints.push('Похоже, в русском тексте встретилась английская буква (например, латинская <code>a</code>, <code>e</code>, <code>o</code>, <code>c</code> или <code>M</code>). Проверь раскладку!');
            }

            row.innerHTML = `
              <summary>
                <span class="test-row-left">${escapeHtml(test.name)}</span>
                <span class="test-pill">Несовпадение</span>
              </summary>
              <div class="test-row-body">
                <div class="test-input-chip"><strong>Ввод:</strong> ${escapeHtml(test.input.join(' / '))}</div>
                <div class="diff-grid">
                  <div class="diff-col"><div class="diff-col-title">Ожидалось</div>${expHtml}</div>
                  <div class="diff-col"><div class="diff-col-title">Твой вывод</div>${actHtml}</div>
                </div>
                ${hints.map((h) => `<div class="hint-banner">${h}</div>`).join('')}
              </div>
            `;
          } else {
            row.innerHTML = `
              <summary>
                <span class="test-row-left">${escapeHtml(test.name)}</span>
                <span class="test-pill">Не пройден</span>
              </summary>
              <div class="test-row-body">
                <div class="hidden-note">Скрытый тест не пройден. Перечитай условие и проверь разные варианты входных данных.</div>
                ${res.used_input_prompt
                  ? '<div class="hint-banner">Убери текст внутри <code>input(...)</code> — используй пустой <code>input()</code>.</div>'
                  : ''}
              </div>
            `;
          }
        }
        els.testsList.appendChild(row);
      }

      if (fatalError) {
        els.testsErrorSlot.innerHTML = renderErrorCard(fatalError);
      }

      const total = task.tests.length;
      if (!abortedEarly) {
        const pct = Math.round((passedCount / total) * 100);
        els.tabTestsBadge.hidden = false;
        els.tabTestsBadge.textContent = `${passedCount}/${total}`;
        els.tabTestsBadge.className = 'tab-badge ' + (passedCount === total ? 'ok' : 'fail');
        els.testsSummarySlot.innerHTML = `
          <div class="tests-summary">
            <div class="tests-summary-top">
              <span>Пройдено ${passedCount} из ${total} тестов</span>
              <span>${pct}%</span>
            </div>
            <div class="tests-bar"><div class="tests-bar-fill" style="width:${pct}%"></div></div>
          </div>
        `;
      } else {
        els.tabTestsBadge.hidden = false;
        els.tabTestsBadge.textContent = 'Ошибка';
        els.tabTestsBadge.className = 'tab-badge fail';
      }

      if (!abortedEarly && passedCount === total) {
        const wasSolved = solvedSet.has(task.id);
        solvedSet.add(task.id);
        try { localStorage.setItem(SOLVED_KEY, JSON.stringify([...solvedSet])); } catch {}
        renderSidebar();
        els.lmsBanner.hidden = false;
        updateNextTaskButton();
        stage.spawnConfetti();
        if (firstPassLines) {
          playChapters(stage.buildChaptersFromStdout(currentTaskId, firstPassLines), firstPassName);
        }
        if (!wasSolved && task.id === 4) {
          showToast('Открылись задача 05 и обе версии «Сборки приключения»!');
        } else if (!wasSolved) {
          showToast(`Задача ${task.code} пройдена! Можно отправлять в LMS.`);
        }
      } else {
        els.lmsBanner.hidden = true;
        stage.setMood('error');
        els.stageSpeech.classList.add('err');
        els.speechText.textContent = fatalError
          ? 'Ой, в коде нашлась ошибка — посмотри подсказку слева!'
          : 'Не все тесты пройдены — проверь различия в выводе слева.';
      }
    } finally {
      setRunningState(false);
    }
  });

  els.tabTests.addEventListener('click', () => switchOutputTab('tests'));
  els.tabCustom.addEventListener('click', () => {
    switchOutputTab('custom');
    els.customInput.focus();
  });

  els.btnRunCustom.addEventListener('click', async () => {
    if (isRunning) return;
    const code = els.editor.value;
    els.customOutputSlot.innerHTML = '';

    if (!engine.isReady()) {
      els.customOutputSlot.innerHTML = renderErrorCard({
        err_type: 'Ожидание',
        err_msg: 'Лесная мастерская ещё загружается, подожди пару секунд.',
        lineno: 0
      });
      return;
    }

    if (!code.trim()) {
      els.customOutputSlot.innerHTML = renderErrorCard({
        err_type: 'Пусто',
        err_msg: 'Редактор пуст — напиши код перед запуском.',
        lineno: 0
      });
      return;
    }

    const rawInput = els.customInput.value.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
    const inputs = rawInput === '' ? [] : rawInput.split('\n');

    setRunningState(true);
    try {
      const res = await engine.runCode(code, inputs);
      if (!res.ok) {
        els.customOutputSlot.innerHTML = renderErrorCard(res);
        stage.setMood('error');
        els.stageSpeech.classList.add('err');
        els.speechText.textContent = 'Ошибка при своём запуске — посмотри подсказку слева!';
        return;
      }

      const lines = normalizeLines(res.stdout);
      const outContent = lines.length
        ? escapeHtml(lines.join('\n'))
        : '<span class="custom-output-empty">(программа ничего не вывела)</span>';

      els.customOutputSlot.innerHTML = `
        <div class="custom-output-box">
          <div class="custom-output-title">Вывод программы</div>
          <div>${outContent}</div>
        </div>
        ${res.used_input_prompt
          ? '<div class="hint-banner">Внутри <code>input(...)</code> есть текст-подсказка. Перед сдачей в LMS оставь скобки пустыми: <code>input()</code>.</div>'
          : ''}
      `;

      if (lines.length) {
        playChapters(stage.buildChaptersFromStdout(currentTaskId, lines), 'Свой запуск');
      }
    } finally {
      setRunningState(false);
    }
  });

  /* ---------------------------------------------------------------------
     Controls
     --------------------------------------------------------------------- */
  function clearResetProgressConfirm() {
    if (resetProgressConfirmTimer) {
      clearTimeout(resetProgressConfirmTimer);
      resetProgressConfirmTimer = null;
    }
    els.btnResetProgress.classList.remove('confirming');
    els.resetProgressLabel.textContent = 'Сбросить прогресс';
  }

  els.btnResetProgress.addEventListener('click', () => {
    if (!els.btnResetProgress.classList.contains('confirming')) {
      els.btnResetProgress.classList.add('confirming');
      els.resetProgressLabel.textContent = 'Точно сбросить?';
      resetProgressConfirmTimer = setTimeout(clearResetProgressConfirm, 3000);
      return;
    }
    clearResetProgressConfirm();
    solvedSet.clear();
    try {
      localStorage.removeItem(SOLVED_KEY);
      TASKS.forEach((t) => localStorage.removeItem(CODE_KEY + t.id));
    } catch {}
    selectTask(1);
    showToast('Прогресс и сохранённые решения сброшены.');
  });

  els.btnResetCode.addEventListener('click', () => {
    if (!els.editor.value.trim()) {
      els.editor.value = '';
      updateEditorMetrics();
      return;
    }
    if (!els.btnResetCode.classList.contains('confirming')) {
      els.btnResetCode.classList.add('confirming');
      els.resetCodeLabel.textContent = 'Точно очистить?';
      resetConfirmTimer = setTimeout(clearResetConfirm, 3000);
      return;
    }
    clearResetConfirm();
    replaceEditorRange(0, els.editor.value.length, '', 0, 0);
    try { localStorage.removeItem(CODE_KEY + currentTaskId); } catch {}
    els.lmsBanner.hidden = true;
    showToast('Редактор очищен (можно вернуть через Ctrl+Z).');
  });

  els.btnReplay.addEventListener('click', () => {
    if (activeChapters.length) {
      const suffix = els.stepperTitle.textContent.replace(/^Главы приключения(?:\s*·\s*)?/, '');
      playChapters(activeChapters, suffix);
    }
  });

  els.btnCopyLms.addEventListener('click', async () => {
    const code = els.editor.value;
    if (!code.trim()) {
      showToast('Нечего копировать — редактор пуст.');
      return;
    }
    const ok = await copyToClipboard(code);
    if (ok) {
      els.copyLmsLabel.textContent = 'Скопировано! Вставляй в LMS';
      setTimeout(() => { els.copyLmsLabel.textContent = 'Скопировать код для LMS'; }, 2200);
    } else {
      showToast('Не удалось скопировать. Выдели код в редакторе вручную.');
    }
  });

  els.btnNextTask.addEventListener('click', () => {
    const targetId = Number(els.btnNextTask.dataset.targetId);
    if (targetId && isTaskUnlocked(targetId)) {
      selectTask(targetId);
    }
  });

  /* ---------------------------------------------------------------------
     Bootstrap
     --------------------------------------------------------------------- */
  function init() {
    const isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    els.shortcutHint.textContent = isMac ? '⌘+Enter — проверить' : 'Ctrl+Enter — проверить';

    stage.init(els.gameCanvas, (displayedEnergy) => {
      els.hudEnergy.textContent = String(displayedEnergy);
    });

    selectTask(1);

    engine.init((state, text) => {
      els.engineStatus.className = 'status-pill' + (state === 'ready' ? ' ready' : (state === 'error' ? ' error' : ''));
      els.engineStatusText.textContent = text;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
