export const errorHandler = (err, req, res, next) => {
  console.error(err);
  const status = err.statusCode || 500;
  res.status(status).json({
    ok: false,
    message: err.message || "Internal Server Error"
  });
};
