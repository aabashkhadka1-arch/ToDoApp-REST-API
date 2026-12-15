
# ToDoApp - REST API

## Introduction
ToDoApp is a collaborative To-Do List REST API developed
using Node.js, Express.js, MongoDB, and Mongoose.

It allows users to create, retrieve, update, and delete
tasks through RESTful API endpoints.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation

1. Clone the repository.
2. Navigate to the server directory.
3. Install dependencies:

   npm install

4. Create a .env file and configure:

   PORT=5001
   MONGO_URI=mongodb://127.0.0.1:27017/Taskdb

5. Start the application:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/tasks | Create a task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## Query Filtering

GET /api/tasks?completed=true

GET /api/tasks?completed=false

## Database

MongoDB is used to store task records.
Mongoose manages database connection,
schema definition, and validation.

## Error Handling

The application includes input validation,
404 error responses, and global error handling.

## Author
Your Name
