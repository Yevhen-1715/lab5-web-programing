// public/js/api.js
const BASE = '/api';

export async function listAnimals() {
  const r = await fetch(`${BASE}/animals`);
  if (!r.ok) throw new Error('Load failed');
  return r.json(); // масив
}

export async function getAnimal(id) {
  const r = await fetch(`${BASE}/animals/${id}`);
  if (!r.ok) throw new Error('Not found');
  return r.json();
}

export async function createAnimal(body) {
  const r = await fetch(`${BASE}/animals`, {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error((await r.json()).errors?.join(', ') || 'Create failed');
  return r.json();
}

export async function updateAnimal(id, body) {
  const r = await fetch(`${BASE}/animals/${id}`, {
    method: 'PUT', headers: {'Content-Type':'application/json'},
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error((await r.json()).errors?.join(', ') || 'Update failed');
  return r.json();
}

export async function deleteAnimal(id) {
  const r = await fetch(`${BASE}/animals/${id}`, { method: 'DELETE' });
  if (!r.ok) throw new Error('Delete failed');
  return r.json();
}
