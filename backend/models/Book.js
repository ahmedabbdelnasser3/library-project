const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      minlength: [1, "Title must be at least 1 character"],
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: [true, "Author is required"],
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      enum: {
        values: [
          "Fiction",
          "Non-Fiction",
          "Science",
          "History",
          "Biography",
          "Fantasy",
          "Mystery",
          "Romance",
          "Thriller",
          "Self-Help",
          "Other",
        ],
        message: "{VALUE} is not a valid genre",
      },
    },
    publishedYear: {
      type: Number,
      required: [true, "Published year is required"],
      min: [1000, "Invalid published year"],
      max: [new Date().getFullYear(), "Published year cannot be in the future"],
    },
    isbn: {
      type: String,
      trim: true,
      unique: true,
      sparse: true,
      match: [/^(?:\d{10}|\d{13})$/, "ISBN must be 10 or 13 digits"],
    },
    price: {
      type: Number,
      min: [0, "Price cannot be negative"],
    },
    pages: {
      type: Number,
      min: [1, "Pages must be at least 1"],
    },
    language: {
      type: String,
      default: "English",
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [2000, "Description cannot exceed 2000 characters"],
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);
