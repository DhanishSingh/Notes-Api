# Notes API

A simple RESTful Notes API built using:

* Node.js
* Express.js
* MongoDB
* Mongoose

This project demonstrates basic backend development concepts including:

* CRUD operations
* REST APIs
* MVC architecture
* MongoDB integration
* Express routing

---

# Features

* Create Notes
* Get All Notes
* Get Single Note
* Update Notes
* Delete Notes

---

# Project Structure

```txt id="7m1q4v"
notes-api/
│
├── src/
│   ├── controllers/
│   │   └── note.controller.js
│   │
│   ├── database/
│   │   └── db.js
│   │
│   ├── models/
│   │   └── note.model.js
│   │
│   ├── routes/
│   │   └── note.routes.js
│   │
│   └── app.js
│
├── .env
├── package.json
├── server.js
└── README.md
```

---

# Installation

## Clone Repository

```bash id="2q8m5v"
git clone <your-repo-url>
```

---

## Navigate Into Project

```bash id="5v2m7q"
cd notes-api
```

---

## Install Dependencies

```bash id="8m1q4v"
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory.

Example:

```env id="1q7m5v"
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

# Run The Server

## Development Mode

```bash id="4m8q2v"
npm run dev
```

Server runs on:

```txt id="7q1m8v"
http://localhost:5000
```

---

# API Endpoints

## Create Note

```http id="2m8q4v"
POST /api/notes
```

### Request Body

```json id="5v1m7q"
{
  "title": "Learn Backend",
  "content": "Practice Express and MongoDB"
}
```

---

## Get All Notes

```http id="8q2m1v"
GET /api/notes
```

---

## Get Single Note

```http id="1m7q5v"
GET /api/notes/:id
```

---

## Update Note

```http id="4q2m8v"
PUT /api/notes/:id
```

### Request Body

```json id="7m2q1v"
{
  "title": "Updated Title",
  "content": "Updated Content"
}
```

---

## Delete Note

```http id="5q8m1v"
DELETE /api/notes/:id
```

---

# Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* nodemon

---

# Concepts Learned

* REST APIs
* CRUD Operations
* MVC Architecture
* Express Routing
* MongoDB Integration
* Mongoose Models
* Async/Await
* Route Parameters
* JSON APIs

---

# Future Improvements

* Authentication (JWT)
* User Accounts
* Validation
* Error Handling Middleware
* Search & Filtering
* Pagination
* Deployment

---

# Author

Dhanish Singh
