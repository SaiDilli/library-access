const librarianOnly = (req, res, next) => {
  if (!req.user || req.user.role !== "LIBRARIAN") {
    return res.status(403).json({
      message: "Librarian access required",
    });
  }

  next();
};

module.exports = librarianOnly;