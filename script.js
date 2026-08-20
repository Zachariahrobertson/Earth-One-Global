const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
  });
});

const systemDetails = {
  '01': 'Public-interest AI research, open computational infrastructure, and the institutions that keep emerging intelligence accountable to the people it serves.',
  '02': 'Long-horizon industrial strategy that turns energy, manufacturing, biotechnology, and critical infrastructure into shared resilience.',
  '03': 'Archives, literature, science, and living culture preserved as active infrastructure for memory, identity, and collective imagination.',
  '04': 'Universal systems for health, education, leisure, and care that convert social wealth into more capable lives.',
  '05': 'The planetary systems view: climate, resources, habitats, and the future generations who will inherit the consequences of our decisions.'
};

document.querySelectorAll('.system-row').forEach((row) => {
  row.addEventListener('click', () => {
    document.querySelector('.system-row.active')?.classList.remove('active');
    row.classList.add('active');
    document.querySelector('#system-detail').textContent = systemDetails[row.dataset.system];
  });
});

const searchInput = document.querySelector('#article-search');
const categoryFilter = document.querySelector('#article-filter');
const noResults = document.querySelector('#no-results');

function filterArticles() {
  const query = searchInput.value.toLowerCase().trim();
  const category = categoryFilter.value;
  let visibleCount = 0;
  document.querySelectorAll('.article').forEach((article) => {
    const matchesText = article.textContent.toLowerCase().includes(query);
    const matchesCategory = category === 'all' || article.dataset.category === category;
    const visible = matchesText && matchesCategory;
    article.classList.toggle('hidden', !visible);
    if (visible) visibleCount += 1;
  });
  noResults.hidden = visibleCount > 0;
}

searchInput?.addEventListener('input', filterArticles);
categoryFilter?.addEventListener('change', filterArticles);
