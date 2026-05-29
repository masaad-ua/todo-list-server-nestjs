# Todo List Server

Backend REST API for the Todo List application built with **NestJS** and **TypeScript**.

The server provides endpoints for creating, retrieving, and deleting tasks.

---

## Tech Stack

* NestJS
* TypeScript
* REST API
* Class Validator
* Jest

---

## Features

* Get all tasks
* Create new task
* Delete task by ID
* DTO validation
* CORS support
* Unit testing support

---

## Project Structure

```text
src/
├── tasks/
│   ├── dto/
│   │   └── create-task.dto.ts
│   │
│   ├── model/
│   │   └── task.model.ts
│   │
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── tasks.module.ts
│
├── app.module.ts
└── main.ts
```

---

## Installation

Clone repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run start:dev
```

Server will be available at:

```text
http://localhost:3001
```

---

## API Endpoints

### Get All Tasks

Request:

```http
GET /tasks
```

Response:

```json
[
  {
    "id": 1,
    "text": "Learn NestJS",
  }
]
```

---

### Create Task

Request:

```http
POST /tasks
```

Body:

```json
{
  "title": "New Task"
}
```

Response:

```json
{
  "id": 2,
  "title": "New Task",
  "createdAt": "2026-05-27T10:05:00.000Z"
}
```

---

### Delete Task

Request:

```http
DELETE /tasks/:id
```

Example:

```http
DELETE /tasks/2
```

Response:

```http
204 No Content
```

---

## Validation

Task title:

* Required
* String
* Maximum length: 255 characters

Example DTO:

```ts
export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;
}
```

---

## CORS Configuration

The server is configured to allow requests from the frontend application:

```ts
app.enableCors({
  origin: 'http://localhost:3000',
});
```

---

## Available Scripts

Run development mode:

```bash
npm run start:dev
```

Run production mode:

```bash
npm run start:prod
```

Build application:

```bash
npm run build
```

Run tests:

```bash
npm run test
```

Run test coverage:

```bash
npm run test:cov
```

---

## Future Improvements

* PostgreSQL integration
* TypeORM
* Task update endpoint
* Task completion status
* Authentication & Authorization
* Docker support
* Swagger documentation

---

## Author

Maksym Osypchuk

Junior Full Stack Developer Test Assignment

Frontend: React + TypeScript

Backend: NestJS + TypeScript