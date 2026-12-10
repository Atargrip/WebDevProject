# WebDevProject — Музыкалық веб-қосымша және REST API

Бұл жоба **Node.js** және **Express** негізінде жасалған музыкалық тректер мен пайдаланушыларды басқаруға арналған веб-қосымша және REST API. Жоба аясында пайдаланушыларды аутентификациялау (JWT + bcrypt) және рөлдер бойынша авторизациялау жүйесі, сондай-ақ деректер қорымен жұмыс істеу іске асырылған.

## Негізгі мүмкіндіктер

- **Аутентификация және авторизация:**
  - Парольдерді `bcryptjs` арқылы қауіпсіз хэштеу.
  - Жүйеге кірген кезде `jsonwebtoken` (JWT) токенін генерациялау (cookie және JSON түрінде).
  - Токенді тексеру (`authenticateToken`) және пайдаланушы рөлін тексеру (`authorizeRoles`) middleware-лері.
  - Токеннің жарамдылығын `/verify` маршруты арқылы тексеру.
- **Пайдаланушылар мен тректер (CRUD):**
  - Музыкалық тректерді көру, қосу, жаңарту және өшіру.
  - Пайдаланушыларды басқару және таңдаулы тректер (`favorites`) тізімін жүргізу.
- **Бірнеше деректер қорын қолдау:**
  - **SQLite** (`better-sqlite3`) — негізгі API және пайдаланушыларды сақтау.
  - **MongoDB** (`mongoose`) — `/mongoapi` маршруттары.
  - **MySQL** (`mysql2` және `sequelize`) — `/mysql` және `/sequelize` маршруттары.
- **Веб-интерфейс:**
  - `EJS` (кіру, тіркелу және басты беттер) және `Handlebars (hbs)` (CRUD беттері).

## Қолданылған технологиялар

- **Backend:** Node.js, Express 5
- **Аутентификация:** `bcryptjs`, `jsonwebtoken`, `dotenv`
- **Деректер қорлары:** `better-sqlite3`, `mongoose`, `mysql2`, `sequelize`
- **Шаблондар:** `ejs`, `express-handlebars`, `hbs`

## Жоба құрылымы

```text
WebDevProject/
├── controllers/     # Логика (API, беттер, аутентификация)
├── data/            # Деректер қорларына қосылу және бастапқы деректер
├── middleware/      # JWT тексеру және рөлдік авторизация (auth.middleware.js)
├── models/          # Mongoose және Sequelize модельдері
├── routes/          # API және веб-беттердің маршруттары
├── views/           # EJS және Handlebars (hbs) шаблондары, CSS
├── app.js           # Express баптаулары мен маршруттарды қосу
└── server.js        # Серверді іске қосу нүктесі
```

## Іске қосу нұсқаулығы

1. **Репозиторийді клондау және бумаға кіру:**


    Менде көп БД қабаттанып қолданғаннан кейін mongoDB істемесе проект құлайды, басқаша реализовать ете алмадым(

   ```bash
   git clone https://github.com/Atargrip/WebDevProject.git
   cd WebDevProject
   ```

3. **Тәуелділіктерді орнату:**
   ```bash
   npm install
   ```

4. **Орта айнымалыларын баптау:**
   Жобаның түбірлік бумасында `.env` файлын жасап, қажетті параметрлерді көрсетіңіз:
   ```env
   PORT=3000
   JWT_SECRET=your_secret_key
   MONGODB_URI=mongodb://127.0.0.1:27017/music_streaming_db
   MYSQL_HOST=localhost
   MYSQL_USER=root
   MYSQL_PASSWORD=your_password
   MYSQL_DATABASE=musicAPI
   ```

5. **Серверді іске қосу:**
   ```bash
   npm start
   ```
   Сервер әдепкі бойынша `http://localhost:3000` мекенжайында іске қосылады.

## Негізгі маршруттар

### Аутентификация (браузер және API)
- `GET /register` — тіркелу беті
- `POST /register` — жаңа пайдаланушыны тіркеу
- `GET /login` — кіру беті
- `POST /login` — жүйеге кіру (JWT токенін `cookie` ретінде сақтайды)
- `GET /logout` — жүйеден шығу
- `GET /verify` — JWT токенінің жарамдылығын тексеру (`Authorization: Bearer <token>` немесе cookie арқылы)

### REST API (SQLite)
- `GET /api/music` — барлық тректерді алу
- `GET /api/music/:id` — ID бойынша тректі алу
- `POST /api/music` — жаңа трек қосу
- `PUT /api/music/:id`, `PATCH /api/music/:id` — тректі жаңарту
- `DELETE /api/music/:id` — тректі өшіру
- `GET /api/users` — барлық пайдаланушыларды алу
- `GET /api/users/:id` — пайдаланушыны ID бойынша алу
- `POST /api/users` — пайдаланушы құру
- `GET /api/users/:userId/favorites` — пайдаланушының таңдаулы тректері
- `POST /api/users/:userId/favorites/:trackId` — таңдаулыларға трек қосу
- `DELETE /api/users/:userId/favorites/:trackId` — таңдаулылардан өшіру

### Басқа маршруттар
- `GET /` — басты веб-бет
- `/mongoapi/music` — MongoDB арқылы тректер API-і
- `/mysql` — MySQL веб-интерфейсі және `/mysql/music` API-і
- `/sequelize` — Sequelize веб-интерфейсі және `/sequelize/music` API-і
