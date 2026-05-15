const errorHandler = (err, req, res, next) => {
  // console.log(err.stack);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  if (err.name === "ValidationError") {
    // Mongoose schema validation failed
    const errors = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({ message: "Validation failed", errors });
  } else if (err.name === "CastError") {
    // Invalid type like wrong Date format or ObjectId
    return res
      .status(400)
      .json({ message: `Invalid ${err.path}: ${err.value}` });
  } else {
    // Any other error (e.g., server/database)
    return res.status(statusCode).json({
      message: err.message,
      stack: process.env.NODE_ENV === "production" ? "error" : err.stack,
    });
  }
};

module.exports = errorHandler;
