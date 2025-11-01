import { listAnimals, deleteAnimal } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
  const cardsContainer = document.querySelector('.cards');
  const searchInput = document.querySelector('.left-text input[type="text"]');
  const searchBtn = document.querySelector('.Search');
  const clearBtn = document.querySelector('.Clear');
  const sortToggle = document.getElementById('sortToggle');
  const countBtn = document.querySelector('.Count-button');
  const totalEl = document.getElementById('totalSum');

  let animals = [];

  async function load() {
    const data = await listAnimals();
    animals = Array.isArray(data) ? data : [];
    render(animals);
    updateTotalAll();
  }

  function render(list) {
    if (!list || list.length === 0) {
      cardsContainer.innerHTML = `<p>No animals yet.</p>`;
      return;
    }
    cardsContainer.innerHTML = list.map(animal => `
      <div class="card" data-id="${animal.id}">
        <img src="images/${animal.type.toLowerCase()}.jpg" alt="${animal.title}">
        <div class="text">
          <h3 class="name">${animal.title}</h3>
          <p>${animal.description}</p>
          <p>Price: ${animal.expense}</p>
          <p>Type: ${animal.type}</p>
          <div class="buttons">
            <button class="Edit" data-id="${animal.id}">Edit</button>
            <button class="Remove" data-id="${animal.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function applySearch(q) {
    const needle = (q || '').toLowerCase();
    Array.from(cardsContainer.children).forEach(card => {
      const match = card.querySelector('.name').textContent.toLowerCase().includes(needle);
      card.style.display = match ? '' : 'none';
    });
  }

  function updateTotalAll() {
    const total = animals.reduce((sum, a) => sum + Number(a.expense || 0), 0);
    if (totalEl) totalEl.textContent = `$${total}`;
  }

  function sortByMostExpensive() {
    const sorted = [...animals].sort((a, b) => b.expense - a.expense);
    render(sorted);
  }

  // UI handlers
  if (searchBtn && searchInput) searchBtn.addEventListener('click', () => applySearch(searchInput.value));
  if (clearBtn && searchInput)  clearBtn.addEventListener('click', () => { searchInput.value=''; applySearch(''); });
  if (searchInput)              searchInput.addEventListener('input', (e) => applySearch(e.target.value));
  if (sortToggle)               sortToggle.addEventListener('change', () => sortToggle.checked ? sortByMostExpensive() : render(animals));
  if (countBtn)                 countBtn.addEventListener('click', updateTotalAll);

  // edit/remove
  // edit/remove (НАБАГАТО НАДІЙНІШЕ)
cardsContainer.addEventListener('click', async (e) => {
  const card = e.target.closest('.card');       // шукаємо картку
  if (!card) return;
  const id = card.dataset.id;                   // id тепер із картки

  const editBtn = e.target.closest('.Edit');
  const removeBtn = e.target.closest('.Remove');

  if (editBtn) {
    if (!id) { alert('Missing id!'); return; }
    window.location.href = `edit.html?id=${id}`;
    return;
  }

  if (removeBtn) {
    if (!id) { alert('Missing id!'); return; }
    if (!confirm('Delete this animal?')) return;
    try {
      await deleteAnimal(id);
      animals = animals.filter(a => String(a.id) !== String(id));
      render(animals);
      updateTotalAll();
      alert('Animal removed!');
    } catch (err) {
      alert(`Delete error: ${err.message}`);
      console.error(err);
    }
  }
});


  // start
  try { await load(); }
  catch (err) {
    console.error(err);
    cardsContainer.innerHTML = `<p style="color:red">Failed to load animals.</p>`;
  }
});
