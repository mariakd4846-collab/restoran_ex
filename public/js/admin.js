import { onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import { collection, doc, getDoc, addDoc, updateDoc, deleteDoc, onSnapshot } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { auth, db } from './firebase.js';

const noAccess = document.getElementById('no-access');
const panel = document.getElementById('panel');
const form = document.getElementById('dish-form');
const formTitle = document.getElementById('form-title');
const saveBtn = document.getElementById('save-btn');
const cancelBtn = document.getElementById('cancel-btn');
const errorBox = document.getElementById('error');
const tbody = document.getElementById('dishes-body');
const empty = document.getElementById('empty');

let editingId = null;

async function logout() {
  await signOut(auth);
  window.location.href = 'index.html';
}

document.getElementById('logout-btn').addEventListener('click', logout);
document.getElementById('logout-btn-guest').addEventListener('click', logout);

function resetForm() {
  editingId = null;
  form.reset();
  formTitle.textContent = 'Добавить блюдо';
  saveBtn.textContent = 'Добавить';
  cancelBtn.classList.add('hidden');
}

cancelBtn.addEventListener('click', resetForm);

function renderRow(id, dish) {
  const tr = document.createElement('tr');
  tr.className = 'border-b border-text/10';

  const cells = [dish.name, dish.category, dish.price, dish.weight];
  for (const value of cells) {
    const td = document.createElement('td');
    td.className = 'py-2 pr-4';
    td.textContent = value;
    tr.appendChild(td);
  }

  const actions = document.createElement('td');
  actions.className = 'py-2 text-right whitespace-nowrap';

  const editBtn = document.createElement('button');
  editBtn.textContent = 'Изменить';
  editBtn.className = 'border border-accent text-text rounded-lg px-3 py-1 mr-2 hover:bg-accent hover:text-white';
  editBtn.addEventListener('click', () => {
    editingId = id;
    form.elements.name.value = dish.name;
    form.elements.category.value = dish.category;
    form.elements.price.value = dish.price;
    form.elements.weight.value = dish.weight;
    formTitle.textContent = 'Изменить блюдо';
    saveBtn.textContent = 'Сохранить';
    cancelBtn.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';
  deleteBtn.className = 'border border-danger text-danger rounded-lg px-3 py-1 hover:bg-danger hover:text-white';
  deleteBtn.addEventListener('click', async () => {
    if (!confirm(`Удалить блюдо «${dish.name}»?`)) return;
    await deleteDoc(doc(db, 'dishes', id));
  });

  actions.append(editBtn, deleteBtn);
  tr.appendChild(actions);
  return tr;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorBox.classList.add('hidden');
  const data = {
    name: form.elements.name.value.trim(),
    category: form.elements.category.value.trim(),
    price: Number(form.elements.price.value),
    weight: Number(form.elements.weight.value)
  };

  try {
    if (editingId) {
      await updateDoc(doc(db, 'dishes', editingId), data);
    } else {
      await addDoc(collection(db, 'dishes'), data);
    }
    resetForm();
  } catch (err) {
    errorBox.textContent = 'Ошибка: ' + err.message;
    errorBox.classList.remove('hidden');
  }
});

function loadDishes() {
  onSnapshot(collection(db, 'dishes'), (snapshot) => {
    tbody.innerHTML = '';
    empty.classList.toggle('hidden', !snapshot.empty);
    snapshot.forEach((d) => tbody.appendChild(renderRow(d.id, d.data())));
  });
}

onAuthStateChanged(auth, async (user) => {
  if (!user) {
    window.location.href = 'index.html';
    return;
  }

  const userDoc = await getDoc(doc(db, 'users', user.uid));
  if (userDoc.exists() && userDoc.data().role === 'admin') {
    panel.classList.remove('hidden');
    loadDishes();
  } else {
    noAccess.classList.remove('hidden');
  }
});
