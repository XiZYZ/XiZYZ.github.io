const areas = [
  {id: 'finite-groups', zh: '有限群', en: 'Finite groups'},
  {id: 'permutation-groups', zh: '置换群', en: 'Permutation groups'},
  {id: 'graph-theory', zh: '代数图论', en: 'Algebraic graph theory'}
];

// Both labels belong to one link or control.
const bilingual = (zh, en) => `${zh} <span class="en" lang="en">${en}</span>`;

document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  const nav = [
    ['home', 'index.html', '首页', 'Home'],
    ['papers', 'publications.html', '学术成果', 'Publications'],
    ['about', 'about.html', '关于我', 'About Me']
  ];
  const name = '朱砚舟 <span lang="en">Yan Zhou <span class="surname">ZHU</span></span>';
  const brand = page === 'home'
    ? `<h1 class="brand">${name}</h1>`
    : `<a class="brand" href="index.html">${name}</a>`;
  document.querySelector('.masthead').innerHTML = `
    <div class="mast wrap">
      <a class="skip" href="#main">跳至正文 <span lang="en">Skip to content</span></a>
      ${brand}
      <nav aria-label="主导航 Main navigation">
        ${nav.map(([id, href, zh, en]) =>
          `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${bilingual(zh, en)}</a>`
        ).join('')}
      </nav>
    </div>`;

  document.querySelectorAll('[data-areas]').forEach(box => {
    box.innerHTML = areas.map(a => `<a href="${a.id}.html">${bilingual(a.zh, a.en)}</a>`).join('');
  });
});
