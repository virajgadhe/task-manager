# Backend Server for Task Manager

## Local Setup

Install dependencies:

```sh
npm install
```

Set up environment variables:

```sh
cp .env.example .env
```

Then open .env and set the appropriate values for all environment variables.

Run pending migrations:

```sh
npx prisma migrate dev
```

Regenerate Prisma client

```sh
npx prisma generate
```

To seed database with sample data

```sh
npx prisma db seed
```

Start the local development server:

```sh
npm run dev
```

Access the server in your browser:

http://localhost:5001

Or test using `curl`:

```sh
curl http://localhost:5001
```

Swagger UI is available at:

```bash
http://localhost:5001/api-docs
```

This project uses Jest and Supertest for testing.
Run tests using:

```sh
npm test
```

To run tests:

```sh
npm test
```

To run tests with coverage:

```sh
npm test -- --coverage
```

To start the Prisma Studio (to interact with the database),

```sh
npx prisma studio
```

## API Endpoints

### Tasks

- **GET** `/api/tasks`  
  Get all tasks (search, filter, sort, pagination)

- **POST** `/api/tasks`  
  Create a new task

- **GET** `/api/tasks/:id`  
  Get task by ID

- **PUT** `/api/tasks/:id`  
  Update a task

- **DELETE** `/api/tasks/:id`  
  Delete a task

- **PATCH** `/api/tasks/:id/toggle`  
  Toggle task completion status

### Stats

- **GET** `/api/tasks/stats`  
  Get task statistics (total, active, completed)
