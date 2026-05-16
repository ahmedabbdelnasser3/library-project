# 📚 Library Management System API

A full-stack **Library Management System** built using **Node.js, Express.js, MongoDB, and Mongoose** following the **MVC architecture pattern**, with a modern frontend UI included.

---

# 🚀 Features

## 👨‍💼 Authors Module
- Full CRUD operations
- Input validation using `express-validator`
- Filter authors by:
  - Name
  - Nationality
- Prevent deleting authors who still have books assigned

## 📖 Books Module
- Full CRUD operations
- MongoDB relationships using Mongoose `populate()`
- Search books by:
  - Title
  - Description
  - Author
- Advanced filtering:
  - Genre
  - Language
  - Availability
  - Published year range
  - Price range

---

# 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB + Mongoose
- **Validation:** express-validator
- **Frontend:** HTML, CSS, JavaScript
- **API Testing:** Postman

---

# 📁 Project Structure

```bash
library-project/
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authorController.js
│   │   └── bookController.js
│   │
│   ├── middleware/
│   │   └── validate.js
│   │
│   ├── models/
│   │   ├── Author.js
│   │   └── Book.js
│   │
│   ├── routes/
│   │   ├── authorRoutes.js
│   │   └── bookRoutes.js
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   └── index.html
│
└── LibraryAPI.postman_collection.json
```

---

# ✅ Requirements Coverage

| Requirement | Status |
|---|---|
| CRUD APIs for Authors & Books | ✅ |
| MVC Project Structure | ✅ |
| MongoDB Database using Mongoose | ✅ |
| Validation using express-validator | ✅ |
| Filtering & Search APIs | ✅ |
| Postman Collection | ✅ |
| Frontend UI | ✅ Bonus |

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

```bash
git clone <your-repository-url>
cd library-project/backend
```

---

## 2️⃣ Install Dependencies

```bash
npm install
```

---

## 3️⃣ Configure Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/library_db
```

### Using MongoDB Atlas?

Replace `MONGO_URI` with your MongoDB Atlas connection string:

```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/library_db
```

---

# ▶️ Running the Project

## Development Mode

```bash
npm run dev
```

## Production Mode

```bash
npm start
```

---

# 🌐 Application URLs

| Service | URL |
|---|---|
| Frontend UI | `http://localhost:5000` |
| API Base URL | `http://localhost:5000/api` |

---

# 📮 API Endpoints

# 👨‍💼 Authors APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/authors` | Get all authors |
| GET | `/api/authors/:id` | Get author by ID |
| POST | `/api/authors` | Create a new author |
| PUT | `/api/authors/:id` | Update author |
| DELETE | `/api/authors/:id` | Delete author |

### 🔍 Query Parameters

```http
GET /api/authors?name=ahmed&nationality=egyptian
```

---

# 📚 Books APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/books` | Get all books |
| GET | `/api/books/search` | Search books |
| GET | `/api/books/:id` | Get book by ID |
| POST | `/api/books` | Create a new book |
| PUT | `/api/books/:id` | Update book |
| DELETE | `/api/books/:id` | Delete book |

---

## 🔍 Filtering Examples

### Filter by Genre
```http
GET /api/books?genre=Fantasy
```

### Filter by Price Range
```http
GET /api/books?minPrice=10&maxPrice=100
```

### Filter by Published Year
```http
GET /api/books?minYear=2010&maxYear=2024
```

### Filter by Availability
```http
GET /api/books?available=true
```

### Search by Title / Description
```http
GET /api/books/search?q=harry
```

### Search by Author
```http
GET /api/books/search?author=rowling
```

---

# 📦 Postman Collection

A complete Postman collection is included:

```bash
LibraryAPI.postman_collection.json
```

## How to Use

1. Open Postman
2. Click **Import**
3. Select the collection file
4. Run:
   - `Create Author`
   - then `Create Book`
5. IDs will be automatically stored in variables for other requests

---

# 🧪 Validation & Error Handling

- All `POST` and `PUT` requests are validated using `express-validator`
- Returns proper HTTP status codes:
  - `400` → Validation errors
  - `404` → Resource not found
  - `500` → Server errors

---

# 🔗 Database Relationship

Each book is linked to an author using MongoDB ObjectId references:

```js
author: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Author"
}
```

Book details automatically populate author information using:

```js
.populate("author")
```

---

# 🎨 Frontend UI

The project includes a simple frontend interface that allows users to:
- Manage authors
- Manage books
- Search and filter books
- Interact with the API visually

---

# 📌 Future Improvements

- Authentication & Authorization
- JWT Security
- Pagination
- File Uploads
- Docker Support
- Unit Testing

---

# 👨‍💻 Author

Developed by Ahmed Abd El Nasser 🚀