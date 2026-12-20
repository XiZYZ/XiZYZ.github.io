const frame = document.querySelector('#main iframe');
const loading = document.querySelector('.loading');
let revealed = false;

function revealIsland() {
  frame.removeAttribute('inert');
  if (revealed) return;
  revealed = true;
  loading.classList.add('is-done');
  const done = () => loading.remove();
  loading.addEventListener('transitionend', done, { once: true });
  setTimeout(done, 450);
}

function loadFailed() {
  if (revealed || loading.classList.contains('is-error')) return;
  loading.lang = document.documentElement.lang;
  loading.classList.add('is-error');
  loading.textContent = '加载失败 / Unable to load';
  const retry = document.createElement('button');
  retry.type = 'button';
  retry.textContent = '重试 / Retry';
  retry.onclick = () => location.reload();
  loading.append(retry);
}

function onSceneLoad() {
  const doc = frame.contentDocument;
  // 本地文件可能无法读取 iframe，由内页显示加载状态。
  if (!doc) return revealIsland();
  const canvas = doc.querySelector('#scene');
  if (!canvas) return loadFailed();
  canvas.addEventListener('webglcontextcreationerror', loadFailed, { once: true });

  // 模块可能早于 iframe 的 load 事件失败，监听后立即检查一次。
  const observer = new MutationObserver(checkScene);
  function checkScene() {
    if (canvas.classList.contains('ready')) revealIsland();
    else if (canvas.classList.contains('failed')) loadFailed();
    else return;
    observer.disconnect();
  }
  observer.observe(canvas, { attributes: true, attributeFilter: ['class'] });
  checkScene();
}

if (frame.contentDocument?.querySelector('#scene')) onSceneLoad();
else frame.addEventListener('load', onSceneLoad, { once: true });
