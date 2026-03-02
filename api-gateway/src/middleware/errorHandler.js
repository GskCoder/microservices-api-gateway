//Centralized Error Handling Middleware

module.exports = (err, req, res, next) => {
  //If response already sent then delegate to default handler
  if (res.headersSent) {
    return next(err);
  }

  const statusCode = err.status || 500;

  console.error("Error occurred:", err);  //Log full error internally

  //Avoiding  the risk of exposing sensitive details
  const message = process.env.NODE_ENV === "production" ? "Internal Server Error" : err.message;

  res.status(statusCode).json({
    status: "ERROR",
    message,
  });
};