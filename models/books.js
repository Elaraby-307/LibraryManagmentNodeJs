const mongoose = require("mongoose");
const validator = require("validator");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
    },

    author: {
      type: String,
      required: [true, "Author name is required"],
      trim: true,
    },

    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      validate: {
        validator: validator.isISBN,
        message: "Invalid ISBN format",
      },
    },

    category: {
      type: String,
      required: [true, "Category is required"],
    },

    totalCopies: {
      type: Number,
      required: true,
      min: [1, "Book must have at least 1 copy"],
    },

    availableCopies: {
      type: Number,
      default: 1,
      min: [0, "Available copies cannot be negative"],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Book", bookSchema);