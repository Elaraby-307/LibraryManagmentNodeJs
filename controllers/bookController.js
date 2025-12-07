const Book = require("../models/books");
const { success, fail, error } = require("../utils/response");

// ========== ADD BOOK ==========
exports.addBook = async (req, res) => {
  try {
    const { title, author, isbn, category, totalCopies, availableCopies } = req.body;

    const existingBook = await Book.findOne({ isbn });
    if (existingBook) {
      return fail(res, ["A book with this ISBN already exists"], 400);
    }

    const book = await Book.create({
      title,
      author,
      isbn,
      category,
      totalCopies,
      availableCopies,
    });

    return success(res, book, 201);
  } catch (err) {
    return error(res, err.message);
  }
};



// ========== GET ALL BOOKS (Search + Filter) ==========
exports.getAllBooks = async (req, res) => {
  try {
    let { search, category, page, limit } = req.query;

    // default pagination values
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;

    const skip = (page - 1) * limit;

    // --------- FILTER & SEARCH ---------
    const query = {};

    if (search) {
      query.$or = [
        { title: new RegExp(search, "i") },
        { author: new RegExp(search, "i") },
        { isbn: new RegExp(search, "i") },
      ];
    }

    if (category) {
      query.category = category;
    }

    // --------- EXECUTE QUERY WITH PAGINATION ---------
    const books = await Book.find(query)
      .skip(skip)
      .limit(limit);

    // total count (without pagination)
    const totalBooks = await Book.countDocuments(query);

    const totalPages = Math.ceil(totalBooks / limit);

    return success(res, {
      page,
      limit,
      totalBooks,
      totalPages,
      results: books.length,
      books,
    });

  } catch (err) {
    return error(res, err.message);
  }
};




// ========== GET SINGLE BOOK ==========
exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) return fail(res, ["Book not found"], 404);

    return success(res, book);
  } catch (err) {
    return error(res, err.message);
  }
};


// ========== UPDATE BOOK ==========
exports.updateBook = async (req, res) => {
  try {
    const updated = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updated) return fail(res, ["Book not found"], 404);

    return success(res, updated);
  } catch (err) {
    return error(res, err.message);
  }
};

// ========== DELETE BOOK ==========
exports.deleteBook = async (req, res) => {
  try {
    const deleted = await Book.findByIdAndDelete(req.params.id);

    if (!deleted) return fail(res, ["Book not found"], 404);

    return success(res, { message: "Book deleted successfully" });
  } catch (err) {
    return error(res, err.message);
  }
};