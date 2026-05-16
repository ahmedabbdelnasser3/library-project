# 📚 Library Management System

## Project Structure
```
library-project/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   ├── authorController.js
│   │   └── bookController.js
│   ├── middleware/
│   │   └── validate.js        # Validation error handler
│   ├── models/
│   │   ├── Author.js          # Mongoose schema
│   │   └── Book.js            # Mongoose schema
│   ├── routes/
│   │   ├── authorRoutes.js    # With express-validator
│   │   └── bookRoutes.js      # With express-validator
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
│   └── index.html             # Full UI (Bonus)
└── LibraryAPI.postman_collection.json
```

---

## ✅ Requirements Coverage

| Requirement | Status |
|---|---|
| CRUD APIs (Authors + Books) | ✅ 10 endpoints |
| Postman Collection | ✅ 15 requests |
| Database using Mongoose | ✅ 2 models with schemas |
| 2 Query (Filtration) APIs | ✅ GET /books (genre, year, price, language, availability) + GET /books/search + GET /authors (name, nationality) |
| Project Structure | ✅ MVC pattern |
| Validations with 400 status | ✅ express-validator on all POST/PUT |
| Frontend (Bonus) | ✅ Full UI |

---

## 🚀 How to Run

### Prerequisites
- Node.js (v16+)
- MongoDB running locally OR MongoDB Atlas account

### Step 1 – Install dependencies
```bash
cd backend
npm install
```

### Step 2 – Configure environment
Edit `backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/library_db
```
> **Using MongoDB Atlas?** Replace MONGO_URI with your Atlas connection string:
> `MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/library_db`

### Step 3 – Start the server
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

### Step 4 – Open the app
- **Frontend UI:** http://localhost:5000
- **API Base:** http://localhost:5000/api

---

## 📮 API Endpoints

### Authors
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/authors | Get all authors (supports ?name=&nationality=) |
| GET | /api/authors/:id | Get author by ID |
| POST | /api/authors | Create author |
| PUT | /api/authors/:id | Update author |
| DELETE | /api/authors/:id | Delete author |

### Books
| Method | Endpoint | Description |
|---|---|---|
| GET | /api/books | Get all books (filter: genre, language, available, minYear, maxYear, minPrice, maxPrice) |
| GET | /api/books/search | Search by title/description (?q=) or author (?author=) |
| GET | /api/books/:id | Get book by ID (with author populated) |
| POST | /api/books | Create book |
| PUT | /api/books/:id | Update book |
| DELETE | /api/books/:id | Delete book |

---

## 📮 Postman Collection
1. Open Postman
2. Click **Import**
3. Select `LibraryAPI.postman_collection.json`
4. Run **Create Author** first → ID auto-saves to variable
5. Then run **Create Book** → ID auto-saves to variable
6. All other requests use these variables automatically
