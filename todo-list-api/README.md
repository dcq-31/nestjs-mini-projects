# Todo List API

A REST API for a todo list with JWT authentication, built with NestJS, TypeORM, and PostgreSQL.

> Project based on the [Todo List API project](https://roadmap.sh/projects/todo-list-api).

---

## Requirements

- Node.js 20+
- pnpm
- Docker

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/dcq-31/nestjs-mini-projects.git
cd todo-list-api
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in the values in `.env`.

### 4. Start the database

```bash
docker-compose up -d
```

### 5. Start the development server

```bash
pnpm run start:dev
```

The API will be available at `http://localhost:3000`.
Swagger documentation is available at `http://localhost:3000/docs`.

---

## Scripts

| Command               | Description               |
| --------------------- | ------------------------- |
| `pnpm run start:dev`  | Start in watch mode       |
| `pnpm run start:prod` | Start in production mode  |
| `pnpm run build`      | Compile TypeScript        |
| `pnpm run lint`       | Lint and auto-fix         |
| `pnpm run format`     | Format code with Prettier |

---

## API Endpoints

### Authentication

| Method | Endpoint    | Description                          |
| ------ | ----------- | ------------------------------------ |
| `POST` | `/register` | Register a new user, returns a token |
| `POST` | `/login`    | Log in, returns a token              |

### Todos

All todo endpoints require a `Authorization: Bearer <token>` header.

| Method   | Endpoint     | Description                              |
| -------- | ------------ | ---------------------------------------- |
| `POST`   | `/todos`     | Create a todo                            |
| `GET`    | `/todos`     | List your todos (paginated `?page=&limit=`) |
| `PUT`    | `/todos/:id` | Update a todo                            |
| `DELETE` | `/todos/:id` | Delete a todo                            |

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feat/your-feature`
5. Open a Pull Request
