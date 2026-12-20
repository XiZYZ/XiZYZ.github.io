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
  loading.lang = document.documentElement.lang;
  loading.classList.add('is-error');
  loading.textContent = '加载失败，请刷新页面重试。 Unable to load. Please reload the page.';
}

function onSceneLoad() {
  const doc = frame.contentDocument;
  // Browsers can isolate local file URLs. Let the export handle loading there.
  if (!doc) return revealIsland();
  const canvas = doc.querySelector('#scene');
  if (!canvas) return loadFailed();
  canvas.addEventListener('webglcontextcreationerror', loadFailed, { once: true });

  if (canvas.classList.contains('ready')) return revealIsland();
  const observer = new MutationObserver(() => {
    if (!canvas.classList.contains('ready')) return;
    observer.disconnect();
    revealIsland();
  });
  observer.observe(canvas, { attributes: true, attributeFilter: ['class'] });
}

if (frame.contentDocument?.querySelector('#scene')) onSceneLoad();
else frame.addEventListener('load', onSceneLoad, { once: true });
