# Ресторан — управление блюдами

Двухстраничное веб-приложение: страница входа/регистрации и панель управления блюдами.

**Стек:** Node.js (Express), HTML, Tailwind CSS, Firebase (Authentication, Cloud Firestore).

**Предметная область:** сущность «Блюдо» с полями «Название», «Категория», «Цена», «Вес (г)».

## Запуск

```bash
npm install
npm start
```

Откройте в браузере: http://localhost:3000

`npm start` сначала собирает Tailwind CSS (`prestart`), затем запускает сервер.

## Настройка Firebase

1. Создайте проект в консоли Firebase.
2. Включите **Authentication → Sign-in method → Email/Password**.
3. Создайте **Cloud Firestore** (режим продакшн).
4. В настройках проекта добавьте веб-приложение и скопируйте конфиг в `public/js/firebase.js`.
5. В **Firestore → Rules** вставьте правила:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null && (request.auth.uid == userId || get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
      allow create: if request.auth != null && request.auth.uid == userId && request.resource.data.role == 'user';
    }
    match /dishes/{dishId} {
      allow read, write: if request.auth != null && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin';
    }
  }
}
```

6. Назначить администратора: зарегистрируйтесь на сайте, затем в Firestore откройте документ `users/<uid>` и поменяйте поле `role` с `user` на `admin`.

## Логика

- Регистрация создаёт документ в коллекции `users` с ролью `user`.
- После входа открывается `admin.html`. Администратор видит панель управления, остальные пользователи — сообщение «Нет доступа».
- Блюда хранятся в коллекции `dishes`: добавление, изменение, удаление.

## Docker

```bash
docker build -t restoran .
```

Запуск контейнера не требуется.
