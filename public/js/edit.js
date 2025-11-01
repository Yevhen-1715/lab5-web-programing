import { getAnimal, updateAnimal } from './api.js';

document.addEventListener('DOMContentLoaded', async () => {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    alert('Missing id!');
    window.location.href = 'index.html';
    return;
  }

  const form = document.getElementById('editForm');

  try {
    const animal = await getAnimal(id);
    form.title.value = animal.title;
    form.description.value = animal.description;
    form.expense.value = animal.expense;
    form.type.value = animal.type;
  } catch (err) {
    alert('Animal not found!');
    window.location.href = 'index.html';
    return;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const expense = form.expense.value.trim();
    const type = form.type.value.trim();

    if (!title || title.length < 3) { alert('Please enter a valid title (at least 3 characters).'); return; }
    if (!description || description.length < 5) { alert('Please enter a longer description (at least 5 characters).'); return; }
    if (!expense || isNaN(expense) || Number(expense) <= 0) { alert('Daily expense must be a positive number.'); return; }
    if (!type) { alert('Please select an animal type.'); return; }

    try {
      await updateAnimal(id, {
        title,
        description,
        expense: Number(expense),
        type
      });
      alert('✅ Changes saved!');
      window.location.href = 'index.html';
    } catch (err) {
      alert(`Error: ${err.message}`);
      console.error(err);
    }
  });
});
