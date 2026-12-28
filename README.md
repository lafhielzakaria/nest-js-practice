# NestJS Practice — Cars CRUD

A hands-on NestJS REST API for managing cars with MongoDB, Mongoose, DTO validation, and Docker.

## Run the project with Docker (recommended)

You do **not** need to install Node.js or MongoDB locally when using Docker. You only need Docker Desktop running.

From the repository root, run:

```bash
docker compose up --build -d
```

This starts:
- **API:** NestJS on `http://localhost:3000`
- **MongoDB:** MongoDB 7, available locally on port `27017`
- **Persistent storage:** Docker volume `mongo_data`, so your cars remain after containers restart.

Check the containers:

```bash
docker compose ps
docker compose logs -f api
```

Stop the containers (keeps database data):

```bash
docker compose down
```

Stop and delete the database volume (this permanently deletes saved cars):

```bash
docker compose down -v
```

The API container connects to MongoDB using the Docker service hostname `mongo`. Do not change it to `localhost` inside Docker: inside the API container, localhost refers to the API container itself.

## Run locally without Docker

Requirements: Node.js 20 or newer and MongoDB running locally.

1. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

   On Windows PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

2. Install dependencies and start the API:

   ```bash
   npm install
   npm run start:dev
   ```

3. Make sure MongoDB is running at `mongodb://127.0.0.1:27017/cars_practice` (or change `MONGODB_URI` in `.env`).

## CRUD endpoints

The basic CRUD is already implemented. The global prefix is `/api`.

| Method | URL | Purpose |
|---|---|---|
| POST | `http://localhost:3000/api/cars` | Create a car |
| GET | `http://localhost:3000/api/cars` | Get all cars |
| GET | `http://localhost:3000/api/cars/:id` | Get one car |
| PATCH | `http://localhost:3000/api/cars/:id` | Update a car |
| DELETE | `http://localhost:3000/api/cars/:id` | Delete a car |

### Example: create a car

Send this JSON body to `POST /api/cars` using Postman, Insomnia, or another API client:

```json
{
  "brand": "Toyota",
  "model": "Corolla",
  "year": 2022,
  "color": "White",
  "price": 185000,
  "mileage": 32000,
  "fuelType": "petrol",
  "transmission": "automatic",
  "registrationNumber": "12345-A-6",
  "description": "Well maintained."
}
```

Example update body for `PATCH /api/cars/:id`:

```json
{
  "price": 175000,
  "color": "Black"
}
```

### Validation and error handling

- Required fields and values are validated through DTOs.
- Unknown request properties are rejected.
- Duplicate registration numbers return `409 Conflict`.
- Invalid MongoDB IDs return `400 Bad Request`.
- A car that does not exist returns `404 Not Found`.

## Car model

| Field | Type | Rules |
|---|---|---|
| `brand` | string | Required, 2–40 characters |
| `model` | string | Required, max 50 characters |
| `year` | number | Required, from 1886 to current year + 1 |
| `color` | string | Required |
| `price` | number | Required, greater than or equal to 0 |
| `mileage` | number | Optional, defaults to 0 |
| `fuelType` | enum | `petrol`, `diesel`, `electric`, `hybrid` |
| `transmission` | enum | `manual`, `automatic` |
| `registrationNumber` | string | Required and unique |
| `description` | string | Optional, maximum 500 characters |
| `status` | enum | `available`, `reserved`, `sold` |
| `createdAt`, `updatedAt` | dates | Generated automatically by Mongoose |

## Practice exercises

The basic CRUD is implemented so you can study the code and then extend it. Complete these challenges in order:

1. **Filtering:** add brand, fuel type, transmission, minimum/maximum price, and year filters to `GET /api/cars`.
2. **Pagination:** add `page` and `limit`, and return `data`, `total`, `page`, `limit`, and `totalPages`.
3. **Search:** search by brand or model, case-insensitively.
4. **Sorting:** allow sorting by price, year, or mileage. Whitelist allowed sort fields.
5. **Car status:** add `PATCH /api/cars/:id/status` and enforce your own business rules.
6. **Tests:** unit-test the service and write e2e tests for the endpoints and validation errors.
7. **Swagger:** document DTOs, responses, status codes, and query parameters.

## Suggested project structure

```text
src/
  cars/
    dto/
      create-car.dto.ts
      update-car.dto.ts
    schemas/
      car.schema.ts
    cars.controller.ts
    cars.service.ts
    cars.module.ts
  app.module.ts
  main.ts
Dockerfile
docker-compose.yml
.dockerignore
.env.example
```

## Important implementation rules

- Keep controllers thin; put business logic in services.
- Use DTOs for incoming data. Never pass `req.body` directly to Mongoose.
- Use NestJS exceptions such as `BadRequestException`, `NotFoundException`, and `ConflictException`.
- Validate ObjectIds before querying MongoDB.
- Commit each exercise separately so you can track your progress.
