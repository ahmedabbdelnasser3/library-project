const express = require("express");
const router = express.Router();
const { body, param } = require("express-validator");
const {
  getAuthors,
  getAuthorById,
  createAuthor,
  updateAuthor,
  deleteAuthor,
} = require("../controllers/authorController");
const { handleValidationErrors } = require("../middleware/validate");

const authorValidation = [
  body("name")
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 100 }).withMessage("Name must be 2-100 characters"),
  body("email")
    .optional()
    .isEmail().withMessage("Please enter a valid email"),
  body("birthYear")
    .optional()
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage("Invalid birth year"),
  body("bio")
    .optional()
    .isLength({ max: 1000 }).withMessage("Bio cannot exceed 1000 characters"),
];

const idValidation = [
  param("id").isMongoId().withMessage("Invalid ID format"),
];

router.get("/", getAuthors);
router.get("/:id", idValidation, handleValidationErrors, getAuthorById);
router.post("/", authorValidation, handleValidationErrors, createAuthor);
router.put("/:id", [...idValidation, ...authorValidation], handleValidationErrors, updateAuthor);
router.delete("/:id", idValidation, handleValidationErrors, deleteAuthor);

module.exports = router;
