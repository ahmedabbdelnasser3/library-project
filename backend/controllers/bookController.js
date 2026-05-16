const Book = require("../models/Book");

// @desc  Get all books with filtering (Query API #1 - filter by genre, year, language, availability)
// @route GET /api/books
const getBooks = async (req, res) => {
  try {
    const {
      genre,
      language,
      available,
      minYear,
      maxYear,
      minPrice,
      maxPrice,
      page = 1,
      limit = 10,
    } = req.query;

    const filter = {};
    if (genre) filter.genre = genre;
    if (language) filter.language = new RegExp(language, "i");
    if (available !== undefined) filter.available = available === "true";
    if (minYear || maxYear) {
      filter.publishedYear = {};
      if (minYear) filter.publishedYear.$gte = parseInt(minYear);
      if (maxYear) filter.publishedYear.$lte = parseInt(maxYear);
    }
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = parseFloat(minPrice);
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice);
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Book.countDocuments(filter);
    const books = await Book.find(filter)
      .populate("author", "name nationality")
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: books,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Search books by title or description (Query API #2 - full text search)
// @route GET /api/books/search
const searchBooks = async (req, res) => {
  try {
    const { q, author } = req.query;

    if (!q && !author) {
      return res.status(400).json({
        success: false,
        message: "Please provide a search query (q) or author name",
      });
    }

    const filter = {};
    if (q) {
      filter.$or = [
        { title: new RegExp(q, "i") },
        { description: new RegExp(q, "i") },
      ];
    }

    let books = await Book.find(filter)
      .populate("author", "name nationality")
      .sort({ createdAt: -1 });

    if (author) {
      books = books.filter((book) =>
        book.author?.name?.toLowerCase().includes(author.toLowerCase())
      );
    }

    res.status(200).json({
      success: true,
      total: books.length,
      data: books,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get single book
// @route GET /api/books/:id
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id).populate(
      "author",
      "name bio nationality birthYear email"
    );
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Create new book
// @route POST /api/books
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);
    const populated = await book.populate("author", "name nationality");
    res.status(201).json({ success: true, data: populated });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ success: false, message: "ISBN already exists" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Update book
// @route PUT /api/books/:id
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).populate("author", "name nationality");

    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, data: book });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ success: false, message: "ISBN already exists" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Delete book
// @route DELETE /api/books/:id
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) {
      return res
        .status(404)
        .json({ success: false, message: "Book not found" });
    }
    res.status(200).json({ success: true, message: "Book deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getBooks,
  searchBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
};
