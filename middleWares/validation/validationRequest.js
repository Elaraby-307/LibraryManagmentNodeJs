const { validationResult } = require("express-validator");
const { fail } = require("../../utils/response");

module.exports = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const formatted = errors.array().map(err => err.msg);
    return fail(res, formatted, 400);
  }

    next();
};