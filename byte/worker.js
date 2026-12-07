const INDENT_POLICY = "import io as _byte_io\nimport tokenize as _byte_tokenize\n\nclass ByteIndentationError(IndentationError):\n    \"\"\"A BYTE formatting rule, separate from Python's own syntax errors.\"\"\"\n\n\ndef _byte_check_indentation(source, filename):\n    if isinstance(source, bytes):\n        tokens = _byte_tokenize.tokenize(_byte_io.BytesIO(source).readline)\n    else:\n        tokens = _byte_tokenize.generate_tokens(_byte_io.StringIO(source).readline)\n    levels = ['']\n    for token in tokens:\n        if token.type == _byte_tokenize.INDENT:\n            indentation = token.string\n            parent = levels[-1]\n            if not indentation.startswith(parent) or indentation[len(parent):] not in ('    ', '\\t'):\n                column = len(indentation) + 1\n                raise ByteIndentationError(\n                    'BYTE requires 4 spaces or 1 tab for each indentation level',\n                    (filename, token.start[0], column, token.line, token.start[0], column + 1),\n                )\n            levels.append(indentation)\n        elif token.type == _byte_tokenize.DEDENT:\n            levels.pop()\n";
import { loadPyodide } from './pyodide/pyodide.mjs';
let decoder = new TextDecoder();
let pyodide, runId, inputControl, inputBytes, interrupt, output = '', outputCount = 0, lines = 0, limited = false, requestId = 0, inputMode, prepared, inputIndex, reportedInputIndex, lastInputReport;
const send = (type, data = {}) => postMessage({type, runId, ...data});
function flush() { if (output) { send('stdout', {text: output}); output = ''; } }
function write(buffer) {
  const text = decoder.decode(buffer, {stream:true});
  if (!limited) {
    for (const char of text) {
      if (outputCount >= 100000 || lines >= 3000) { limited = true; flush(); send('output_limit'); break; }
      output += char; outputCount++; if (char === '\n') lines++;
    }
    if (output.length >= 512 || text.includes('\n')) flush();
  }
  return buffer.length;
}
function reportPreparedInput(force = false) {
  const now = performance.now();
  if (reportedInputIndex === inputIndex || (!force && now - lastInputReport < 50)) return;
  reportedInputIndex = inputIndex;
  lastInputReport = now;
  send('prepared_read', {line: inputIndex});
}

function stdin() {
  flush();
  if (inputMode === 'prepared') {
    if (inputIndex >= prepared.length) return null;
    const line = prepared[inputIndex++];
    reportPreparedInput();
    return line + '\n';
  }
  Atomics.store(inputControl, 0, 0);
  const current = ++requestId;
  send('stdin_request', {requestId: current});
  Atomics.wait(inputControl, 0, 0);
  if (Atomics.load(inputControl, 0) === 2) { pyodide.checkInterrupt(); return null; }
  const length = Atomics.load(inputControl, 1);
  return new TextDecoder().decode(inputBytes.slice(0, length)) + '\n';
}
self.reportPythonError = (kind, message, traceback, filename, line, column, endLine, endColumn, indexLength) => {
  flush();
  send('python_error', {kind, message, filename, line, column, endLine, endColumn, indexLength, traceback});
};
self.onmessage = async ({data}) => {
  if (data.type === 'init') {
    try {
      send('initializing');
      pyodide = await loadPyodide({indexURL: new URL('./pyodide/', self.location.href).href});
      pyodide.runPython(INDENT_POLICY);
      pyodide.FS.mkdirTree('/workspace'); pyodide.FS.chdir('/workspace');
      send('ready');
    } catch (error) { send('runtime_error', {message: String(error)}); }
  }
  if (data.type === 'run' && pyodide) {
    runId = data.runId; inputMode = data.mode; prepared = data.input.split(/\r\n|\n|\r/); inputIndex = 0; reportedInputIndex = 0; lastInputReport = -Infinity;
    inputControl = new Int32Array(data.inputBuffer, 0, 2); inputBytes = new Uint8Array(data.inputBuffer, 8); interrupt = new Uint8Array(data.interruptBuffer);
    decoder = new TextDecoder(); output = ''; outputCount = 0; lines = 0; limited = false; requestId = 0;
    pyodide.setInterruptBuffer(interrupt); pyodide.setStdout({write}); pyodide.setStderr({write}); pyodide.setStdin({stdin, isatty: true});
    try {
    // Remove files and bytecode from previous runs, including deleted project files.
    function clearDirectory(path) {
      for (const name of pyodide.FS.readdir(path)) {
        if (name === '.' || name === '..') continue;
        const child = path + '/' + name;
        if (pyodide.FS.isDir(pyodide.FS.lstat(child).mode)) { clearDirectory(child); pyodide.FS.rmdir(child); }
        else pyodide.FS.unlink(child);
      }
    }
    clearDirectory('/workspace');
    for (const file of data.files ?? [{name: 'main.py', code: data.code}]) {
      if (/^[A-Za-z_][A-Za-z0-9_]{0,59}\.py$/.test(file.name)) pyodide.FS.writeFile('/workspace/' + file.name, file.code, {encoding:'utf8'});
    }
    pyodide.globals.set('_studio_code', data.code);
      pyodide.runPython(String.raw`
import traceback as _studio_traceback
import ast as _studio_ast
import js as _studio_js
import sys as _studio_sys
import importlib as _studio_importlib
import linecache as _studio_linecache
import importlib.machinery as _studio_machinery

for _studio_name, _studio_module in list(_studio_sys.modules.items()):
    _studio_path = getattr(_studio_module, '__file__', '') or ''
    if isinstance(_studio_path, str) and _studio_path.startswith('/workspace/'):
        del _studio_sys.modules[_studio_name]
_studio_importlib.invalidate_caches()
_studio_linecache.clearcache()
if '/workspace' not in _studio_sys.path:
    _studio_sys.path.insert(0, '/workspace')

def _studio_report_error(error):
    tb = error.__traceback__
    if tb is not None:
        tb = tb.tb_next
    if isinstance(error, ByteIndentationError):
        original = ''.join(_studio_traceback.format_exception_only(type(error), error))
    else:
        original = ''.join(_studio_traceback.format_exception(type(error), error, tb))
    filename = '/workspace/main.py'
    line = column = end_line = end_column = 0
    index_length = -1
    if isinstance(error, SyntaxError) and str(error.filename).startswith('/workspace/'):
        filename = error.filename
        line, column = error.lineno or 0, error.offset or 0
        end_line, end_column = error.end_lineno or 0, error.end_offset or 0
    else:
        source = []
        # Frame columns are UTF-8 byte offsets. Convert them to 1-based character columns.
        def character_column(line_no, byte_offset):
            if byte_offset is None or byte_offset < 0 or not 1 <= line_no <= len(source):
                return 0
            return len(source[line_no - 1].encode('utf-8')[:byte_offset].decode('utf-8', errors='ignore')) + 1

        raw_frame = tb
        for frame in _studio_traceback.extract_tb(tb):
            if frame.filename.startswith('/workspace/') and '/' not in frame.filename[len('/workspace/'):]:
                filename = frame.filename
                try:
                    with open(filename, encoding='utf-8') as _studio_file:
                        source = _studio_file.read().split('\n')
                except OSError:
                    source = []
                line = frame.lineno
                end_line = frame.end_lineno or line
                column = character_column(line, frame.colno)
                end_column = character_column(end_line, frame.end_colno)
                if raw_frame.tb_next is None and type(error) is IndexError and str(error) in ('string index out of range', 'list index out of range'):
                    try:
                        position = (frame.lineno, frame.colno, frame.end_lineno, frame.end_colno)
                        for node in _studio_ast.walk(_studio_ast.parse('\n'.join(source))):
                            if not isinstance(node, _studio_ast.Subscript) or (node.lineno, node.col_offset, node.end_lineno, node.end_col_offset) != position:
                                continue
                            if isinstance(node.value, _studio_ast.Name):
                                name = node.value.id
                                values = raw_frame.tb_frame.f_locals
                                value = values[name] if name in values else raw_frame.tb_frame.f_globals.get(name)
                            elif isinstance(node.value, _studio_ast.Constant):
                                value = node.value.value
                            else:
                                break
                            if (type(value) is str and str(error) == 'string index out of range') or (type(value) is list and str(error) == 'list index out of range'):
                                index_length = len(value)
                            break
                    except BaseException:
                        pass
            raw_frame = raw_frame.tb_next
    try:
        message = str(error.msg if isinstance(error, SyntaxError) else error)
    except BaseException:
        message = ''
    _studio_js.reportPythonError(type(error).__name__, message, original, filename.removeprefix('/workspace/'), line, column, end_line, end_column, index_length)

_studio_original_loader = _studio_machinery.SourceFileLoader.source_to_code

def _studio_checked_source(self, data, path, *, _optimize=-1):
    code = _studio_original_loader(self, data, path, _optimize=_optimize)
    if path.startswith('/workspace/') and '/' not in path[len('/workspace/'):]:
        _byte_check_indentation(data, path)
    return code

try:
    _studio_compiled = compile(_studio_code, '/workspace/main.py', 'exec')
    _byte_check_indentation(_studio_code, '/workspace/main.py')
    _studio_machinery.SourceFileLoader.source_to_code = _studio_checked_source
    exec(_studio_compiled, {'__name__': '__main__', '__file__': '/workspace/main.py'})
except BaseException as _studio_error:
    _studio_report_error(_studio_error)
finally:
    _studio_machinery.SourceFileLoader.source_to_code = _studio_original_loader
`);
      flush(); reportPreparedInput(true); send('run_complete');
    } catch (error) { flush(); reportPreparedInput(true); send('run_error', {message: String(error)}); }
  }
};
