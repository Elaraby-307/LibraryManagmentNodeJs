const Book = require("../models/books");
const Borrow = require("../models/borrow");
const { success, fail, error } = require("../utils/response");

// ============================
// CREATE BORROW (member)
// ============================
exports.borrowBook = async (req, res) => {
  try {
    const { book } = req.body; // member = from req.user.id

    const userId = req.user.id;

    // Check book exists
    const selectedBook = await Book.findById(book);
    if (!selectedBook) return fail(res, ["Book not found"], 404);

    // Check availability
    if (selectedBook.availableCopies <= 0) {
      return fail(res, ["No copies available"], 400);
    }

    // Due date (14 days)
    const borrowDate = new Date();
    const dueDate = new Date();
    dueDate.setDate(borrowDate.getDate() + 14);

    // Create borrow record
    const borrow = await Borrow.create({
      member: userId,
      book,
      borrowDate,
      dueDate,
    });

    // Decrease availableCopies
    selectedBook.availableCopies -= 1;
    await selectedBook.save();

    return success(res, borrow, 201);

  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// RETURN BOOK (member)
// ============================
exports.returnBook = async (req, res) => {
  try {
    const borrowId = req.params.id;

    const borrow = await Borrow.findById(borrowId).populate("book");
    if (!borrow) return fail(res, ["Borrow record not found"], 404);

    if (borrow.returnDate) {
      return fail(res, ["Book already returned"], 400);
    }

    // Return date now
    const returnDate = new Date();
    borrow.returnDate = returnDate;

    // Calculate fine
    let fine = 0;
    if (returnDate > borrow.dueDate) {
      const diff = returnDate - borrow.dueDate;
      const daysLate = Math.ceil(diff / (1000 * 60 * 60 * 24));
      fine = daysLate * 5; // 5 EGP per day
    }

    borrow.fineAmount = fine;
    await borrow.save();

    // Increase availableCopies
    const book = await Book.findById(borrow.book._id);
    book.availableCopies += 1;
    await book.save();

    return success(res, {
      message: "Book returned successfully",
      fine,
    });

  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// GET MEMBER BORROWS
// ============================
exports.getMyBorrows = async (req, res) => {
  try {
    const borrows = await Borrow.find({ member: req.user.id })
      .populate("book", "title author isbn");

    return success(res, borrows);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// ADMIN — ALL BORROWS
// ============================
exports.getAllBorrows = async (req, res) => {
  try {
    const borrows = await Borrow.find()
      .populate("member", "name email")
      .populate("book", "title author isbn");

    return success(res, borrows);
  } catch (err) {
    return error(res, err.message);
  }
};