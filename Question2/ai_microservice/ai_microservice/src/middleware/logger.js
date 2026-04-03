module.exports = (req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    console.log({
      requestId: req.id,
      method: req.method,
      url: req.originalUrl,
      status: res.statusCode,
      duration: `${Date.now() - start}ms`
    });
  });

  next();
};
