const cardsContainer = document.querySelector('.cards');

const searchInput = document.querySelector('.left-text input[type="text"]');
const searchBtn   = document.querySelector('.Search');
const clearBtn    = document.querySelector('.Clear');

const sortToggle  = document.getElementById('sortToggle'); 
const countBtn    = document.querySelector('.Count-button'); 
const totalEl     = document.getElementById('totalSum');    

const originalOrder = cardsContainer ? Array.from(cardsContainer.children) : [];

function getAllCards() {
  return Array.from(cardsContainer?.children || []);
}

function getName(cardEl) {
  return (cardEl.querySelector('.name')?.textContent || '').trim();
}

function getPrice(cardEl) {
  const dp = cardEl.dataset?.price;
  if (dp != null && dp !== '') return Number(dp) || 0;

  const pEl = Array.from(cardEl.querySelectorAll('p'))
    .find(el => /price\s*:/i.test(el.textContent));
  if (!pEl) return 0;
  const m = pEl.textContent.match(/price\s*:\s*([0-9]+(\.[0-9]+)?)/i);
  return m ? Number(m[1]) || 0 : 0;
}

function applySearch(q) {
  const needle = (q || '').toLowerCase();
  getAllCards().forEach(card => {
    const match = getName(card).toLowerCase().includes(needle);
    card.style.display = match ? '' : 'none';
  });
}

function sortByMostExpensive() {
  const cards = getAllCards();
  cards.sort((a, b) => getPrice(b) - getPrice(a));
  cards.forEach(c => cardsContainer.appendChild(c));
}

function restoreOriginalOrder() {
  originalOrder.forEach(c => cardsContainer.appendChild(c));
}

function updateTotalAll() {
  if (!totalEl) return;
  const total = getAllCards().reduce((sum, card) => sum + getPrice(card), 0);
  totalEl.textContent = `$${total}`;
}

function wireRemoval() {
  if (!cardsContainer) return;
  cardsContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.Remove');
    if (!btn) return;
    const card = e.target.closest('[class^="card-"], .card-generic'); 
    if (!card) return;

    card.remove();         
    updateTotalAll();       
  });
}

if (searchBtn && searchInput) {
  searchBtn.addEventListener('click', () => applySearch(searchInput.value));
}
if (clearBtn && searchInput) {
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    applySearch('');
  });
}
if (searchInput) {
  searchInput.addEventListener('input', (e) => applySearch(e.target.value));
}

if (sortToggle) {
  sortToggle.addEventListener('change', () => {
    if (sortToggle.checked) sortByMostExpensive();
    else restoreOriginalOrder();
  });
}

if (countBtn) {
  countBtn.addEventListener('click', updateTotalAll);
}

document.addEventListener('DOMContentLoaded', () => {
  applySearch(''); 
  updateTotalAll();    
  wireRemoval();      
});


function findCard(el) {
  return el.closest('[class^="card-"], [data-price]');
}

function wireRemoval() {
  if (!cardsContainer) return;

  cardsContainer.addEventListener('click', (e) => {
    const removeBtn = e.target.closest('.Remove');
    if (!removeBtn) return;

    const card = findCard(removeBtn);
    if (!card) return;
    card.remove();

    if (Array.isArray(originalOrder) && originalOrder.length) {
      const idx = originalOrder.indexOf(card);
      if (idx !== -1) originalOrder.splice(idx, 1);
    }

    if (sortToggle && sortToggle.checked) {
      const cards = Array.from(cardsContainer.children);
      cards.sort((a, b) => getPrice(b) - getPrice(a));
      cards.forEach(c => cardsContainer.appendChild(c));
    }

    updateTotalAll();
  });
}
