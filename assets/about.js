const frame = document.querySelector('#main iframe');
const loading = document.querySelector('.loading');

function revealIsland() {
  frame.removeAttribute('inert');
  loading.remove();
}

function loadFailed() {
  loading.lang = document.documentElement.lang;
  loading.textContent = 'Unable to load. Please reload the page.';
}

function onSceneLoad() {
  const doc = frame.contentDocument;
  // Browsers can isolate local file URLs. Let the export handle loading there.
  if (!doc) return revealIsland();
  const canvas = doc.querySelector('#scene');
  if (!canvas || !window.DecompressionStream) return loadFailed();
  canvas.addEventListener('webglcontextcreationerror', loadFailed, { once: true });

  function showScene() {
    const labels = {
      home: '返回 Return to courtyard',
      spin: '自动旋转 Auto-rotate',
      reset: '复位 Reset view'
    };
    for (const [id, label] of Object.entries(labels)) {
      const control = doc.getElementById(id);
      if (!control) continue;
      control.setAttribute('aria-label', label);
      control.title = label;
    }
    revealIsland();
  }

  if (canvas.classList.contains('ready')) return showScene();
  const observer = new MutationObserver(() => {
    if (!canvas.classList.contains('ready')) return;
    observer.disconnect();
    showScene();
  });
  observer.observe(canvas, { attributes: true, attributeFilter: ['class'] });
}

if (frame.contentDocument?.querySelector('#scene')) onSceneLoad();
else frame.addEventListener('load', onSceneLoad, { once: true });
