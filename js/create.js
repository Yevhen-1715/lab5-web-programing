const STORAGE_KEY = 'animals';

const loadAnimals = () => JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
const saveAnimals = (list) => localStorage.setItem(STORAGE_KEY, JSON.stringify(list));

const TYPE_IMG = {
  Cow: 'images/cow.jpg',
  Hipopotam: 'images/гіпопотам.jpg',
  Rhinoceros: 'images/rhinoceros.jpg',
  Skunk: 'images/skunk.jpg',
  Ferret: 'images/ferret.jpg'
};

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('createForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));

    const title = data.title?.trim();
    const desc  = data.description?.trim() || '';
    const type  = data.type;
    const price = Number(data.expense || 0);

    if (!title || !type || Number.isNaN(price) || price < 0) {
      alert('Заповни Title, обери Type і перевір Daily expense ≥ 0');
      return;
    }

    const animals = loadAnimals();
    animals.push({
      id: Date.now(),
      name: title,              
      description: desc,
      price,                    
      type,
      image: TYPE_IMG[type] || 'images/default.jpg'
    });

    saveAnimals(animals);
    location.href = 'index.html';
  });
});
