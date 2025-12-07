const Borrow = require("../models/borrow");
const Book = require("../models/books");
const User = require("../models/members");
const { success, error } = require("../utils/response");

// =======================================
// 1) MOST BORROWED BOOKS
// =======================================
exports.getMostBorrowedBooks = async (req, res) => {
  try {
    const books = await Borrow.aggregate([
      {
        $group: {
          _id: "$book",
          borrowCount: { $sum: 1 }
        }
      },
      { $sort: { borrowCount: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "books",
          localField: "_id",
          foreignField: "_id",
          as: "book"
        }
      },
      { $unwind: "$book" }
    ]);

    return success(res, books);
  } catch (err) {
    return error(res, err.message);
  }
};

// =======================================
// 2) TOP ACTIVE MEMBERS
// =======================================
exports.getTopMembers = async (req, res) => {
  try {
    const members = await Borrow.aggregate([
      {
        $group: {
          _id: "$member",
          borrowCount: { $sum: 1 }
        }
      },
      { $sort: { borrowCount: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "members",
          localField: "_id",
          foreignField: "_id",
          as: "member"
        }
      },
      { $unwind: "$member" }
    ]);

    return success(res, members);
  } catch (err) {
    return error(res, err.message);
  }
};

// =======================================
// 3) LATE RETURNS REPORT
// =======================================
exports.getLateReturns = async (req, res) => {
  try {
    const lateBorrows = await Borrow.find({
      returnDate: { $ne: null },
      $expr: { $gt: ["$returnDate", "$dueDate"] }
    })
      .populate("member", "name email")
      .populate("book", "title author isbn");

    return success(res, lateBorrows);
  } catch (err) {
    return error(res, err.message);
  }
};

// =======================================
// 4) CURRENTLY BORROWED BOOKS
// =======================================
exports.getCurrentBorrowedBooks = async (req, res) => {
  try {
    const activeBorrows = await Borrow.find({
      returnDate: null
    })
      .populate("member", "name email")
      .populate("book", "title author isbn");

    return success(res, activeBorrows);
  } catch (err) {
    return error(res, err.message);
  }
};