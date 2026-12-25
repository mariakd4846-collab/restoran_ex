import { createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js';
import { doc, setDoc } from 'https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js';
import { auth, db } from './firebase.js';

const form = document.getElementById('auth-form');
const title = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const toggleBtn = document.getElementById('toggle-btn');
const errorBox = document.getElementById('error');

let isLogin = true;

function setMode(login) {
  isLogin = login;
  title.textContent = login ? 'Вход в систему' : 'Регистрация';
  submitBtn.textContent = login ? 'Войти' : 'Зарегистрироваться';
  toggleBtn.textContent = login ? 'Нет аккаунта? Зарегистрироваться' : 'Есть аккаунт? Войти';
  errorBox.classList.add('hidden');
}

toggleBtn.addEventListener('click', () => setMode(!isLogin));

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  errorBox.classList.add('hidden');
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  try {
    if (isLogin) {
      await signInWithEmailAndPassword(auth, email, password);
    } else {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, 'users', cred.user.uid), { email, role: 'user' });
    }
    window.location.href = 'admin.html';
  } catch (err) {
    errorBox.textContent = 'Ошибка: ' + err.message;
    errorBox.classList.remove('hidden');
  }
});

onAuthStateChanged(auth, (user) => {
  if (user) window.location.href = 'admin.html';
});
