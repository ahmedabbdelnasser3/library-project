const express = require("express");
const router = express.Router();
const { body, param } = require("express-validator");
const {
  getBooks,
  searchBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} = require("../controllers/bookController");
const { handleValidationErrors } = require("../middleware/validate");

const bookValidation = [
  body("title")
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 1, max: 200 }).withMessage("Title must be 1-200 characters"),
  body("author")
    .notEmpty().withMessage("Author is required")
    .isMongoId().withMessage("Author must be a valid ID"),
  body("genre")
    .notEmpty().withMessage("Genre is required")
    .isIn([
      "Fiction","Non-Fiction","Science","History","Biography",
      "Fantasy","Mystery","Romance","Thriller","Self-Help","Other",
    ]).withMessage("Invalid genre"),
  body("publishedYear")
    .notEmpty().withMessage("Published year is required")
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("Invalid published year"),
  body("isbn")
    .optional()
    .matches(/^(?:\d{10}|\d{13})$/).withMessage("ISBN must be 10 or 13 digits"),
  body("price")
    .optional()
    .isFloat({ min: 0 }).withMessage("Price must be a positive number"),
  body("pages")
    .optional()
    .isInt({ min: 1 }).withMessage("Pages must be at least 1"),
];

const idValidation = [
  param("id").isMongoId().withMessage("Invalid ID format"),
];

router.get("/", getBooks);
router.get("/search", searchBooks);
router.get("/:id", idValidation, handleValidationErrors, getBookById);
router.post("/", bookValidation, handleValidationErrors, createBook);
router.put("/:id", [...idValidation, ...bookValidation], handleValidationErrors, updateBook);
router.delete("/:id", idValidation, handleValidationErrors, deleteBook);

module.exports = router;
