import init, {Workspace, PositionEncoding} from './ruff_wasm.js';

let workspace;
self.onmessage = async ({data}) => {
 try {
  if (!workspace) {
   await init();
   workspace = new Workspace({'target-version': 'py314', format: {'quote-style': 'preserve'}}, PositionEncoding.UTF16);
  }
 } catch {
  self.postMessage({error: 'formatUnavailable'});
  return;
 }
 try {
  self.postMessage({code: workspace.format(data.code)});
 } catch {
  self.postMessage({error: 'formatSyntaxError'});
 }
};
