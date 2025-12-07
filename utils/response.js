exports.success = (res, data = {}, statusCode = 200) => {
  return res.status(statusCode).json({
    state: "success",
    data,
  });
};

exports.fail = (res, data = [], statusCode = 400) => {
  return res.status(statusCode).json({
    state: "fail",
    data,
  });
};

exports.error = (res, message = "Server error", statusCode = 500) => {
  return res.status(statusCode).json({
    state: "error",
    message,
    });
};