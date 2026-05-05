# ABC Literacy Platform

Полнофункциональная игровая платформа для обучения детей грамоте, вдохновлённая Duolingo ABC. Родители управляют профилями детей и отслеживают прогресс; дети проходят уроки фонетики и чтения с мгновенной обратной связью, очками опыта (XP), достижениями и ежедневными сериями.

---

## Технологический стек

| Слой | Технология |
|---|---|
| Backend | Node.js 20, Express 5, Prisma ORM, PostgreSQL 16 |
| Аутентификация | JWT (access 15 мин + refresh 7 дней), bcryptjs |
| Реальное время | Socket.IO 4 |
| Планировщик задач | node-cron (ежедневная оценка серий в 01:00) |
| Документация API | swagger-jsdoc + swagger-ui-express |
| Frontend | React 18, Vite 5, Tailwind CSS 3, Framer Motion 11 |
| Формы | React Hook Form 7 + Zod 3 |
| Графики | Recharts 2 |
| Тестирование | Jest + Supertest (backend), React Testing Library (frontend), Playwright (E2E) |
| DevOps | Docker Compose, GitHub Actions CI |

---

## Требования

- Node.js ≥ 20
- PostgreSQL 16 (или Docker)
- npm ≥ 10

---

## Локальная разработка (без Docker)

### 1. Клонирование и установка

```bash
git clone <repo-url>
cd abc-literacy-platform
```

### 2. Настройка Backend

```bash
cd server
cp .env.example .env
# Отредактируйте .env — укажите DATABASE_URL и JWT-секреты
npm install
npx prisma migrate dev --name init
npx prisma db seed
npm run dev
# API запущено на http://localhost:5000
# Swagger UI доступен на http://localhost:5000/docs
```

### 3. Настройка Frontend

```bash
cd ../client
npm install
npm run dev
# Приложение запущено на http://localhost:5173
```

---

## Docker Compose (одна команда)

```bash
# Из корня проекта
cp server/.env.example server/.env
# Отредактируйте server/.env — укажите JWT-секреты (DATABASE_URL задаётся автоматически)

docker compose up --build
```

Сервисы:
- `postgres` — PostgreSQL 16 на порту 5432
- `server` — API на порту 5000 (ожидает запуска postgres, автоматически выполняет миграции и сид)
- `client` — nginx раздаёт React SPA на порту 80; проксирует `/api` → server

---

## Переменные окружения

Все переменные задаются в `server/.env` (см. `server/.env.example`):

| Переменная | Описание | По умолчанию |
|---|---|---|
| `DATABASE_URL` | Строка подключения Prisma | — |
| `JWT_SECRET` | Секрет подписи access-токена | — |
| `JWT_REFRESH_SECRET` | Секрет подписи refresh-токена | — |
| `BCRYPT_ROUNDS` | Коэффициент стоимости bcrypt | `12` |
| `PORT` | Порт API | `5000` |
| `FRONTEND_URL` | Разрешённый origin CORS | `http://localhost:5173` |
| `NODE_ENV` | `development` / `production` | `development` |
| `ADMIN_EMAIL` | Email администратора (seed) | `admin@abcliteracy.com` |
| `ADMIN_PASSWORD` | Пароль администратора (seed) | `Admin123!` |

---

## Запуск тестов

### Юнит и интеграционные тесты Backend

```bash
cd server
npm test                  # запустить все тесты
npm run test:coverage     # с отчётом о покрытии
```

Интеграционные тесты требуют работающего экземпляра PostgreSQL. Перед запуском укажите `DATABASE_URL` в `server/.env`.

### Компонентные тесты Frontend

```bash
cd client
npm test
```

### E2E-тесты (Playwright)

Требуют одновременного запуска backend API и frontend dev-сервера.

```bash
# Терминал 1
cd server && npm run dev

# Терминал 2
cd client && npm run dev

# Терминал 3
cd client
npx playwright install --with-deps chromium
npx playwright test
npx playwright test --ui   # интерактивный режим
```

Запуск против задеплоенного окружения:

```bash
E2E_BASE_URL=https://your-domain.com npx playwright test
```

---

## Документация API

Swagger UI доступен по адресу `http://localhost:5000/docs` при запущенном сервере.

Все эндпоинты сгруппированы под `/api/v1`:

| Префикс | Описание |
|---|---|
| `/auth` | Регистрация, вход, обновление токена, выход |
| `/children` | CRUD профилей детей, достижения, прогресс |
| `/units` | Единицы учебного плана (публичное чтение, запись для админа) |
| `/lessons` | Уроки внутри единиц |
| `/exercises` | Упражнения внутри уроков |
| `/progress` | Отправка результатов упражнений, завершение урока |
| `/leaderboard` | Таблицы лидеров по возрастным группам |
| `/notifications` | Чтение и отметка уведомлений |
| `/admin` | Статистика платформы, управление пользователями, журнал активности |

---

## Структура папок

```
abc-literacy-platform/
├── server/                     # Express API
│   ├── prisma/
│   │   ├── schema.prisma       # 12 моделей, 4 перечисления
│   │   └── seed.js             # Демонстрационные данные
│   ├── src/
│   │   ├── config/             # Синглтон БД, конфиг Swagger
│   │   ├── middleware/         # Auth, RBAC, валидация, обработчик ошибок, лог активности
│   │   ├── validators/         # Joi-схемы для каждого ресурса
│   │   ├── repositories/       # Слой доступа к данным через Prisma
│   │   ├── services/           # Бизнес-логика, движок геймификации
│   │   ├── controllers/        # Тонкие HTTP-обработчики
│   │   ├── routes/             # Express-роутеры с OpenAPI JSDoc
│   │   ├── socket/             # Отправщик уведомлений Socket.IO
│   │   ├── jobs/               # node-cron — оценщик серий
│   │   ├── utils/              # Утилиты JWT, ответов, пагинации
│   │   └── app.js              # Фабрика Express-приложения
│   ├── server.js               # Точка входа HTTP + Socket.IO
│   ├── tests/
│   │   ├── unit/               # Юнит-тесты движка геймификации
│   │   └── integration/        # Интеграционные тесты Auth и Child API
│   └── Dockerfile
│
├── client/                     # React + Vite SPA
│   ├── src/
│   │   ├── context/            # AuthContext, NotificationContext (Socket.IO)
│   │   ├── services/           # Axios с интерцептором обновления токена при 401
│   │   ├── utils/              # Форматтеры, пороги XP, список аватаров
│   │   ├── components/
│   │   │   ├── layout/         # ParentLayout, AdminLayout
│   │   │   ├── shared/         # ExercisePrompt, Mascot, ConfettiAnimation
│   │   │   └── ui/             # Modal
│   │   ├── features/
│   │   │   ├── auth/           # LandingPage, LoginPage, RegisterPage
│   │   │   ├── parent/         # Dashboard, ChildProgress, Notifications, Settings
│   │   │   ├── child/          # ChildSelector, CurriculumMap, Lesson, Results, Badges, Leaderboard
│   │   │   └── admin/          # AdminDashboard, CurriculumManager, UserManager, ActivityLog
│   │   └── tests/              # Компонентные тесты React Testing Library
│   ├── e2e/                    # E2E-спецификации Playwright
│   ├── playwright.config.js
│   ├── nginx.conf              # SPA-роутинг + прокси /api
│   └── Dockerfile              # Многоэтапная сборка: Vite build → nginx
│
├── docker-compose.yml
└── .github/
    └── workflows/
        └── ci.yml              # Задания CI: тесты backend + сборка frontend
```

---

## Система геймификации

- **Пороги XP:** `[0, 50, 150, 300, 500, 750, 1050, 1400, 1800, 2250]` — 9 уровней
- **Звёзды за урок:** 3 звезды (точность ≥90% + быстро), 2 звезды (≥70%), 1 звезда (иначе)
- **Множитель XP:** ×1.5 бонус за первое прохождение на 3 звезды; ×0.25 за улучшение при повторном прохождении
- **Серия:** Сбрасывается если пропущен 1 день; уведомление STREAK_AT_RISK отправляется через Socket.IO, если с последнего урока прошёл ровно 1 день и серия ≥ 3
- **Достижения:** Выдаются автоматически за первый урок, первую единицу, пороги XP, скоростное прохождение и идеальную точность

---

## Аккаунты по умолчанию (после seed)

| Роль | Email | Пароль |
|---|---|---|
| Администратор | `admin@abcliteracy.com` | `Admin@123456` |
| Демо-родитель | `parent@demo.com` | `Demo1234` |
