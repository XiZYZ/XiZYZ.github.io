// 学术成果按年份倒序，同年按这里的顺序排列。物理论文在 topics 中标记 physics。
// 首页排序和英文简介由 index.html 中的 data-arxiv 条目控制。
const papers = [
  {
    title: 'Finite groups with all involutions fused',
    authors: 'Zheng Guo, Yan Zhou Zhu',
    year: 2026, status: 'preprint', arxiv: '2611.03366',
    topics: ['finite-groups']
  },
  {
    title: 'Non-solvable 2-arc-transitive covers of the Petersen graph',
    authors: 'Jiyong Chen, Cai Heng Li, Ci Xuan Wu, Yan Zhou Zhu',
    journal: 'Journal of Algebra', volume: '714', pages: '469–484', year: 2027, status: 'forthcoming',
    doi: '10.1016/j.jalgebra.2026.10.024', arxiv: '2503.06979',
    topics: ['graph-theory']
  },
  {
    title: 'Coverings of groups, regular Dessins, and surfaces',
    authors: 'Jiyong Chen, Wenwen Fan, Cai Heng Li, Yan Zhou Zhu',
    journal: 'Transactions of the American Mathematical Society', year: 2026, status: 'in-press',
    doi: '10.1090/tran/9870', arxiv: '2409.01979',
    topics: ['graph-theory','finite-groups']
  },
  {
    title: 'A classification of vertex-reversing maps with Euler characteristic coprime to the edge number',
    authors: 'Luyi Liu, Hanyue Yi, Yan Zhou Zhu',
    journal: 'Journal of Algebraic Combinatorics', volume: '64', issue: '3', year: 2026,
    doi: '10.1007/s10801-026-01588-7', arxiv: '2510.07033',
    topics: ['graph-theory']
  },
  {
    title: 'A construction of 2-arc-transitive non-solvable covers of complete graphs',
    authors: 'Jiyong Chen, Cai Heng Li, Ci Xuan Wu, Yan Zhou Zhu',
    journal: 'European Journal of Combinatorics', volume: '136', pages: '104377', year: 2026,
    doi: '10.1016/j.ejc.2026.104377', arxiv: '2604.02316',
    topics: ['graph-theory']
  },
  {
    title: 'Symmetric covers and pseudocovers of complete graphs',
    authors: 'Yan Zhou Zhu',
    journal: 'Discrete Mathematics', volume: '349', issue: '1', pages: '114677', year: 2026,
    doi: '10.1016/j.disc.2025.114677', arxiv: '2210.17118',
    topics: ['graph-theory']
  },
  {
    title: 'Finite semiprimitive permutation groups of rank 3',
    authors: 'Cai Heng Li, Hanyue Yi, Yan Zhou Zhu',
    journal: 'Journal of Group Theory', volume: '29', issue: '1', pages: '169–184', year: 2026,
    doi: '10.1515/jgth-2025-0028', arxiv: '2412.03168',
    topics: ['permutation-groups']
  },
  {
    title: 'Finite imprimitive rank 3 affine groups – I',
    authors: 'Cai Heng Li, Luyi Liu, Hanyue Yi, Yan Zhou Zhu',
    journal: 'Journal of Group Theory', volume: '29', issue: '1', pages: '147–168', year: 2026,
    doi: '10.1515/jgth-2024-0195', arxiv: '2412.02365',
    topics: ['permutation-groups']
  },
  {
    title: 'The finite groups with three automorphism orbits',
    authors: 'Cai Heng Li, Yan Zhou Zhu',
    journal: 'Journal of Algebra', volume: '678', pages: '677–705', year: 2025,
    doi: '10.1016/j.jalgebra.2025.04.028', arxiv: '2403.01725',
    topics: ['finite-groups','permutation-groups']
  },
  {
    title: 'On finite permutation groups of rank three',
    authors: 'Hong Yi Huang, Cai Heng Li, Yan Zhou Zhu',
    journal: 'Journal of Algebra', volume: '666', pages: '703–732', year: 2025,
    doi: '10.1016/j.jalgebra.2024.11.028', arxiv: '2311.04057',
    topics: ['permutation-groups']
  },
  {
    title: 'A proof of Gross’ conjecture on 2-automorphic 2-groups',
    authors: 'Cai Heng Li, Yan Zhou Zhu',
    journal: 'Proceedings of the London Mathematical Society', volume: '129', issue: '5', pages: 'e70002', year: 2024,
    doi: '10.1112/plms.70002', arxiv: '2312.16416',
    topics: ['finite-groups']
  },
  {
    title: 'Identifying oriented spin space groups and related physical properties using an online platform FINDSPINGROUP',
    authors: 'Yutong Yu, Xiaobing Chen, Yanzhou Zhu, Yuhui Li, Renzheng Xiong, Jiayu Li, Yuntian Liu, Qihang Liu',
    journal: 'National Science Review', pages: 'nwag614', year: 2026,
    doi: '10.1093/nsr/nwag614', arxiv: '2604.21397',
    topics: ['physics']
  },
  {
    title: 'Enumeration and representation theory of spin space groups',
    authors: 'Xiaobing Chen, Jun Ren, Yanzhou Zhu, Yutong Yu, Ao Zhang, Pengfei Liu, Jiayu Li, Yuntian Liu, Caiheng Li, Qihang Liu',
    coFirstCount: 4, correspondingAuthor: 'Qihang Liu',
    journal: 'Physical Review X', volume: '14', issue: '3', pages: '031038', year: 2024,
    doi: '10.1103/PhysRevX.14.031038', arxiv: '2307.10369',
    topics: ['physics']
  },
  {
    title: 'Covers and pseudocovers of symmetric graphs',
    authors: 'Cai Heng Li, Yan Zhou Zhu',
    journal: 'Journal of Algebraic Combinatorics', volume: '59', issue: '4', pages: '1021–1036', year: 2024,
    doi: '10.1007/s10801-024-01324-z', arxiv: '2210.02679',
    topics: ['graph-theory']
  }
];

// 首页只列作者和期刊。学术成果页保留完整书目信息。
const journalAbbreviations = {
  'Proceedings of the London Mathematical Society': ['Proc. Lond. Math. Soc.', 'PLMS'],
  'Journal of Algebra': ['J. Algebra', 'J. Algebra'],
  'Transactions of the American Mathematical Society': ['Trans. Amer. Math. Soc.', 'TAMS'],
  'Physical Review X': ['Phys. Rev. X', 'PRX']
};

function shortName(name) {
  const parts = name.split(' ');
  const surname = parts.pop();
  const initials = parts.map(part => part[0] + '.').join('');
  const short = initials + '&nbsp;' + surname;
  return /^Yan ?[zZ]hou Zhu$/.test(name) ? `<strong>${short}</strong>` : short;
}

function shortReference({authors, journal, coFirstCount, correspondingAuthor, status}) {
  const names = authors.split(', ');
  let byline = names.map(shortName).join(', ');
  if (coFirstCount && correspondingAuthor) {
    const first = names.slice(0, coFirstCount).map(shortName).join(', ');
    const others = names.slice(coFirstCount).filter(name => name !== correspondingAuthor).map(shortName).join(', ');
    byline = `${first}&nbsp;<span class="author-role">(co-first authors)</span>${others ? `, ${others}` : ''}, ${shortName(correspondingAuthor)}&nbsp;<span class="author-role">(corresponding author)</span>`;
  }
  const [standard, compact] = journalAbbreviations[journal] || [journal, journal];
  const note = status === 'in-press' ? ', <span class="publication-status">in press</span>' : '';
  return `<p class="reference" title="${authors} — ${journal}"><span class="authors">${byline}</span>,
    <cite class="journal">${standard}</cite><cite class="short-journal">${compact}</cite>${note}</p>`;
}

function paperContents(paper, selected = false) {
  const {title, authors, journal, year, volume, issue, pages, arxiv, doi, status} = paper;
  const issueText = issue ? `(${issue})` : '';
  const volumeText = volume ? ` ${volume}${issueText}` : '';
  const pagination = pages ? `, ${pages}` : '';
  const publicationNote = status === 'forthcoming' ? ', forthcoming' :
    status === 'in-press' ? ', in press' :
    status === 'online' ? ', published online' : '';
  const venue = journal ? `${journal}${volumeText}${pagination}${publicationNote}` : `arXiv:${arxiv}`;
  const byline = authors.replace(/Yan ?[zZ]hou Zhu/, '<strong>$&</strong>');
  const reference = selected && journal
    ? shortReference(paper)
    : `<p class="authors">${byline}</p><p>${venue}</p>`;
  return `${selected ? '' : `<div class="year">${year}</div>`}
    <div class="citation" lang="en">
      <h3>${title}</h3>
      ${reference}
    </div>
    <div class="resources" lang="en">
      ${doi ? `<a href="https://doi.org/${doi}" title="期刊原文" aria-label="Journal — ${title}">Journal</a>` : ''}
      <a href="https://arxiv.org/abs/${arxiv}" aria-label="arXiv — ${title}">arXiv</a>
    </div>`;
}

function paperList(items, start) {
  return items.map((paper, index) => {
    const number = start === undefined ? '' : `<span class="paper-number">${start + index}.</span>`;
    return `<article class="paper">${number}${paperContents(paper)}</article>`;
  }).join('');
}

function setupPaperScroll(slider) {
  const scrollLimit = () => document.documentElement.scrollHeight - document.documentElement.clientHeight;
  function syncPosition() {
    const limit = scrollLimit();
    slider.hidden = limit <= 0;
    slider.value = limit > 0 ? 100 * window.scrollY / limit : 0;
    slider.setAttribute('aria-valuetext', Math.round(slider.valueAsNumber) + '%');
  }
  slider.addEventListener('input', () => {
    window.scrollTo(0, scrollLimit() * slider.valueAsNumber / 100);
  });
  window.addEventListener('scroll', syncPosition, {passive: true});
  window.addEventListener('resize', syncPosition);
  syncPosition();
}

document.addEventListener('DOMContentLoaded', () => {
  const list = document.querySelector('[data-papers]');
  const key = list.dataset.papers;
  if (key === 'selected') {
    for (const entry of list.querySelectorAll('[data-arxiv]')) {
      const paper = papers.find(p => p.arxiv === entry.dataset.arxiv);
      if (paper) entry.insertAdjacentHTML('afterbegin', paperContents(paper, true));
    }
  } else if (key === 'all') {
    const ordered = [...papers].sort((a, b) => b.year - a.year);
    const groups = [
      ['mathematics', bilingual('数学', 'Mathematics'), ordered.filter(p => !p.topics.includes('physics'))],
      ['physics', bilingual('物理', 'Physics'), ordered.filter(p => p.topics.includes('physics'))]
    ];
    let nextNumber = 1;
    list.innerHTML = groups.map(([id, heading, items]) => {
      if (!items.length) return '';
      const articles = paperList(items, nextNumber);
      nextNumber += items.length;
      return `<section class="paper-group" id="${id}"><h2>${heading}</h2>${articles}</section>`;
    }).join('');
    setupPaperScroll(document.querySelector('.paper-scroll'));
  } else {
    list.innerHTML = paperList(papers.filter(p => p.topics.includes(key)));
  }
});
