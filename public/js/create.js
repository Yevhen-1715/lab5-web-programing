import { createAnimal } from './api.js';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('createForm');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const title = e.target.title.value.trim();
    const description = e.target.description.value.trim();
    const expense = e.target.expense.value.trim();
    const type = e.target.type.value.trim();

    if (!title || title.length < 3) { alert('Please enter a valid title (at least 3 characters).'); return; }
    if (!description || description.length < 5) { alert('Please enter a longer description (at least 5 characters).'); return; }
    if (!expense || isNaN(expense) || Number(expense) <= 0) { alert('Daily expense must be a positive number.'); return; }
    if (!type) { alert('Please select an animal type.'); return; }

    try {
      await createAnimal({ title, description, expense: Number(expense), type });
      alert('✅ Animal added successfully!');
      window.location.href = 'index.html';
    } catch (err) {
      alert(`Error: ${err.message}`);
      console.error(err);
    }
  });
});
