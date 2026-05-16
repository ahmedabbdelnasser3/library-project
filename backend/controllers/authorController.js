const Author = require("../models/Author");
const Book = require("../models/Book");

// @desc  Get all authors (with optional filtering)
// @route GET /api/authors
const getAuthors = async (req, res) => {
  try {
    const { nationality, name, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (nationality) filter.nationality = new RegExp(nationality, "i");
    if (name) filter.name = new RegExp(name, "i");

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const total = await Author.countDocuments(filter);
    const authors = await Author.find(filter)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      data: authors,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Get single author by ID
// @route GET /api/authors/:id
const getAuthorById = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res
        .status(404)
        .json({ success: false, message: "Author not found" });
    }
    res.status(200).json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Create new author
// @route POST /api/authors
const createAuthor = async (req, res) => {
  try {
    const author = await Author.create(req.body);
    res.status(201).json({ success: true, data: author });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(400)
        .json({ success: false, message: "Duplicate value error" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Update author
// @route PUT /api/authors/:id
const updateAuthor = async (req, res) => {
  try {
    const author = await Author.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!author) {
      return res
        .status(404)
        .json({ success: false, message: "Author not found" });
    }
    res.status(200).json({ success: true, data: author });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Delete author
// @route DELETE /api/authors/:id
const deleteAuthor = async (req, res) => {
  try {
    const author = await Author.findById(req.params.id);
    if (!author) {
      return res
        .status(404)
        .json({ success: false, message: "Author not found" });
    }
    const booksCount = await Book.countDocuments({ author: req.params.id });
    if (booksCount > 0) {
      return res.status(400).json({
        success: false,
        message: `Cannot delete author. They have ${booksCount} book(s) in the library.`,
      });
    }
    await author.deleteOne();
    res
      .status(200)
      .json({ success: true, message: "Author deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
};
