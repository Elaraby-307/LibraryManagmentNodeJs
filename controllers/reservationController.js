const Reservation = require("../models/reservation");
const Book = require("../models/books");
const { success, fail, error } = require("../utils/response");

// ============================
// MEMBER — CREATE RESERVATION
// ============================
exports.createReservation = async (req, res) => {
  try {
    const { book } = req.body;
    const member = req.user.id;

    const selectedBook = await Book.findById(book);
    if (!selectedBook) return fail(res, ["Book not found"], 404);

    // Ensure book is unavailable
    if (selectedBook.availableCopies > 0) {
      return fail(res, ["Book is available, no need to reserve"], 400);
    }

    const reservation = await Reservation.create({
      member,
      book,
      status: "pending",
    });

    return success(res, reservation, 201);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// MEMBER — GET MY RESERVATIONS
// ============================
exports.getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ member: req.user.id })
      .populate("book", "title author isbn");

    return success(res, reservations);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// ADMIN — GET ALL RESERVATIONS
// ============================
exports.getAllReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find()
      .populate("member", "name email")
      .populate("book", "title author isbn");

    return success(res, reservations);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// ADMIN — UPDATE RESERVATION STATUS
// ============================
exports.updateReservationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!["pending", "approved", "canceled"].includes(status)) {
      return fail(res, ["Invalid status value"], 400);
    }

    const updated = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updated) return fail(res, ["Reservation not found"], 404);

    return success(res, updated);

  } catch (err) {
    return error(res, err.message);
  }
};