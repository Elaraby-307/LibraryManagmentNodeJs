const { error } = require("../utils/response");

module.exports = (err, req, res, next) => {
  console.error(" ERROR LOG:", err);

  // لو فيه status جاي من الـ controller
  const status = err.statusCode || 500;

  // لو فيه message جاي من الـ controller
  const message = err.message || "Internal Server Error";

  return error(res, message, status);
};