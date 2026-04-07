# Blogging Platform API

A REST API for a blogging platform built with NestJS, TypeORM, and PostgreSQL.

> Project based on the [Blogging Platform API project](https://roadmap.sh/projects/blogging-platform-api).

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
cd blogging-platform-api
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

| Method   | Endpoint     | Description                               |
| -------- | ------------ | ----------------------------------------- |
| `POST`   | `/posts`     | Create a post                             |
| `GET`    | `/posts`     | List all posts (supports `?term=` filter) |
| `GET`    | `/posts/:id` | Get a post by ID                          |
| `PUT`    | `/posts/:id` | Update a post                             |
| `DELETE` | `/posts/:id` | Delete a post                             |

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit your changes: `git commit -m "feat: add your feature"`
4. Push to the branch: `git push origin feat/your-feature`
5. Open a Pull Request
