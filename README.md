# NestJS Practice — Cars CRUD

A hands-on NestJS project to practice building a REST API for managing cars. The goal is to implement the CRUD yourself, step by step, rather than copy a finished solution.

## Project goal

Build a REST API that lets users create, list, view, update, and delete cars.

**Suggested stack**
- NestJS + TypeScript
- MongoDB + Mongoose
- class-validator / class-transformer for DTO validation
- Swagger for API documentation
- Jest for unit and e2e tests

## 1. Setup

Create the NestJS application (if you have not already scaffolded it):

```bash
npm i -g @nestjs/cli
nest new nest-js-practice
cd nest-js-practice
```

Install the packages:

```bash
npm install @nestjs/mongoose mongoose
npm install class-validator class-transformer
npm install --save-dev @types/mongoose
```

Generate the feature:

```bash
nest g module cars
nest g controller cars
nest g service cars
```

Create the schema file at `src/cars/schemas/car.schema.ts`. A suggested schema is included in this repository.

## 2. Car model

Each car should contain:

| Field | Type | Rules |
|---|---|---|
| `brand` | string | Required, 2–40 characters |
| `model` | string | Required, 1–50 characters |
| `year` | number | Required, from 1886 to the current year + 1 |
| `color` | string | Required |
| `price` | number | Required, greater than or equal to 0 |
| `mileage` | number | Required, greater than or equal to 0 (km) |
| `fuelType` | enum | `petrol`, `diesel`, `electric`, `hybrid` |
| `transmission` | enum | `manual`, `automatic` |
| `registrationNumber` | string | Required and unique |
| `description` | string | Optional, maximum 500 characters |
| `createdAt`, `updatedAt` | dates | Generated automatically by Mongoose |

## 3. Exercises

Complete these in order. Try each exercise before looking up a solution.

### Exercise 1 — Create a car
- Implement `POST /cars`.
- Create a `CreateCarDto`.
- Validate required fields, number ranges, and enum values.
- Reject a duplicate registration number with HTTP `409 Conflict`.
- Return the created car.

### Exercise 2 — Get all cars
- Implement `GET /cars`.
- Return all cars, sorted by newest first.
- Add optional filters: brand, fuelType, transmission, minPrice, maxPrice, minYear, maxYear.
- Do not put database query logic in the controller.

### Exercise 3 — Get one car
- Implement `GET /cars/:id`.
- Validate the MongoDB ObjectId.
- Return `404 Not Found` if the car does not exist.

### Exercise 4 — Update a car
- Implement `PATCH /cars/:id`.
- Create an `UpdateCarDto` where every field is optional.
- Validate only the fields sent by the client.
- Check registration-number uniqueness when it is changed.
- Return the updated car, or 404 if it does not exist.

### Exercise 5 — Delete a car
- Implement `DELETE /cars/:id`.
- Return a clear success response.
- Return 404 if the car does not exist.

### Exercise 6 — Pagination
- Add `page` and `limit` query parameters to `GET /cars`.
- Set sensible defaults and a maximum limit.
- Return `data`, `total`, `page`, `limit`, and `totalPages`.

### Exercise 7 — Search and sorting
- Search by brand or model (case-insensitive).
- Add sorting by price, year, or mileage.
- Whitelist allowed sort fields; never pass arbitrary client input directly into a MongoDB sort object.

### Exercise 8 — Business rules
- Add `PATCH /cars/:id/status` to mark a car as `available`, `reserved`, or `sold`.
- Prevent invalid status values.
- Decide whether a sold car can be reserved again and document your rule.

### Exercise 9 — Tests
- Unit-test the service: create, list, find, update, delete, duplicate registration number, and missing car.
- E2E-test the HTTP endpoints and validation errors.
- Mock the Mongoose model in unit tests.

### Exercise 10 — API documentation
- Add Swagger using `@nestjs/swagger`.
- Document request DTOs, response shapes, status codes, and query parameters.
- Verify the endpoints from Swagger UI.

## 4. Expected endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/cars` | Create a car |
| GET | `/cars` | List, filter, search, paginate, and sort cars |
| GET | `/cars/:id` | Get one car |
| PATCH | `/cars/:id` | Update a car |
| PATCH | `/cars/:id/status` | Change car status |
| DELETE | `/cars/:id` | Delete a car |

## 5. Suggested project structure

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
```

## 6. Example requests

Create a car:

```http
POST /cars
Content-Type: application/json
```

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

Filter cars:

```http
GET /cars?brand=Toyota&fuelType=petrol&minPrice=50000&maxPrice=250000&page=1&limit=10
```

Update a car:

```http
PATCH /cars/CAR_ID
Content-Type: application/json
```

```json
{
  "price": 175000,
  "color": "Black"
}
```

## 7. Important implementation rules

- Keep controllers thin: controllers handle HTTP concerns; services contain business logic.
- Use DTOs for incoming data. Never pass `req.body` directly to Mongoose.
- Use NestJS exceptions such as `BadRequestException`, `NotFoundException`, and `ConflictException`.
- Validate ObjectIds before querying MongoDB.
- Never expose internal fields such as password hashes (if you later add authentication).
- Keep the schema, DTO validation, and business rules consistent.

## Completion checklist

- [ ] MongoDB connection configured
- [ ] Car schema registered with Mongoose
- [ ] Create car with DTO validation
- [ ] List cars with filters
- [ ] Get car by ID
- [ ] Update car
- [ ] Delete car
- [ ] Duplicate registration number handled
- [ ] Pagination, search, and sorting
- [ ] Status update and business rules
- [ ] Unit and e2e tests
- [ ] Swagger documentation

**Challenge:** Finish the basic CRUD (Exercises 1–5) without following a tutorial. Then commit each exercise separately so you can track your progress.
