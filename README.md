# NestJS Practice

A clean NestJS starter project with Docker configuration. The cars CRUD implementation has been removed so you can practice NestJS from scratch.

## Run with Docker

```bash
docker compose up --build -d
```

API: http://localhost:3000

Check containers and logs:

```bash
docker compose ps
docker compose logs -f api
```

Stop containers:

```bash
docker compose down
```

Remove containers and the database volume:

```bash
docker compose down -v
```

## Run locally

```bash
npm install
npm run start:dev
```
