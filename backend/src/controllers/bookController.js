const prisma = require("../config/prisma");

const getBooks = async (req, res) => {
  try {
    const {
      search,
      category,
      page = 1,
      limit = 10,
    } = req.query;

    const pageNumber = Math.max(Number(page), 1);
    const limitNumber = Math.min(Math.max(Number(limit), 1), 50);
    const skip = (pageNumber - 1) * limitNumber;

    const where = {};

    if (search) {
      where.OR = [
        {
          title: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          author: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          isbn: {
            contains: search,
            mode: "insensitive",
          },
        },
      ];
    }

    if (category) {
      where.category = {
        equals: category,
        mode: "insensitive",
      };
    }
    

    const [books, totalBooks] = await Promise.all([
      prisma.book.findMany({
        where,
        orderBy: {
          createdAt: "desc",
        },
        skip,
        take: limitNumber,
      }),
      prisma.book.count({
        where,
      }),
    ]);

    res.json({
      books,
      pagination: {
        page: pageNumber,
        limit: limitNumber,
        totalBooks,
        totalPages: Math.ceil(totalBooks / limitNumber),
      },
    });
  } catch (error) {
    console.error("Get books error:", error);

    res.status(500).json({
      message: "Failed to fetch books",
    });
  }
};

const getBookById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid book ID",
      });
    }

    const book = await prisma.book.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.json(book);
  } catch (error) {
    console.error("Get book error:", error);

    res.status(500).json({
      message: "Failed to fetch book",
    });
  }
};

const createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      isbn,
      categoryId,
      description,
      totalCopies,
      coverImage,
    } = req.body;

    if (!title || !author) {
      return res.status(400).json({
        message: "Title and author are required",
      });
    }

    const copies = totalCopies || 1;

    const book = await prisma.book.create({
      data: {
        title,
        author,
        isbn,
        categoryId: categoryId ? Number(categoryId) : null,
        description,
        totalCopies: Number(copies),
        availableCopies: Number(copies),
        coverImage,
      },
      include: {
        category: true,
      },
    });

    res.status(201).json({
      message: "Book created successfully",
      book,
    });
  } catch (error) {
    console.error("Create book error:", error);

    res.status(500).json({
      message: "Failed to create book",
    });
  }
};

const updateBook = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid book ID",
      });
    }

    const {
      title,
      author,
      isbn,
      categoryId,
      description,
      totalCopies,
      coverImage,
    } = req.body;

    const existingBook = await prisma.book.findUnique({
      where: { id },
    });

    if (!existingBook) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    let newAvailableCopies = existingBook.availableCopies;

    if (totalCopies !== undefined) {
      const difference =
        Number(totalCopies) - existingBook.totalCopies;

      newAvailableCopies =
        existingBook.availableCopies + difference;

      if (newAvailableCopies < 0) {
        newAvailableCopies = 0;
      }
    }

    const book = await prisma.book.update({
      where: { id },
      data: {
        title,
        author,
        isbn,
        categoryId:
          categoryId !== undefined
            ? categoryId
              ? Number(categoryId)
              : null
            : undefined,
        description,
        totalCopies:
          totalCopies !== undefined
            ? Number(totalCopies)
            : undefined,
        availableCopies: newAvailableCopies,
        coverImage,
      },
      include: {
        category: true,
      },
    });

    res.json({
      message: "Book updated successfully",
      book,
    });
  } catch (error) {
    console.error("Update book error:", error);

    res.status(500).json({
      message: "Failed to update book",
    });
  }
};

const deleteBook = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid book ID",
      });
    }

    const existingBook = await prisma.book.findUnique({
      where: { id },
    });

    if (!existingBook) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    await prisma.book.delete({
      where: { id },
    });

    res.json({
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.error("Delete book error:", error);

    res.status(500).json({
      message: "Failed to delete book",
    });
  }
};

const getBookAvailability = async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message: "Invalid book ID",
      });
    }

    const book = await prisma.book.findUnique({
      where: { id },
      select: {
        id: true,
        title: true,
        totalCopies: true,
        availableCopies: true,
      },
    });

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    res.json({
      bookId: book.id,
      title: book.title,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies,
      issuedCopies: book.totalCopies - book.availableCopies,
      available: book.availableCopies > 0,
    });
  } catch (error) {
    console.error("Book availability error:", error);

    res.status(500).json({
      message: "Failed to check book availability",
    });
  }
};
const getBooksByCategory = async (req, res) => {
  try {
    const categoryId = Number(req.params.id);

    if (Number.isNaN(categoryId)) {
      return res.status(400).json({
        message: "Invalid category ID",
      });
    }

    const books = await prisma.book.findMany({
      where: {
        categoryId,
      },
      include: {
        category: true,
      },
      orderBy: {
        title: "asc",
      },
    });

    res.json({
      count: books.length,
      books,
    });
  } catch (error) {
    console.error("Category books error:", error);

    res.status(500).json({
      message: "Failed to fetch category books",
    });
  }
};
module.exports = {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  getBookAvailability,
  getBooksByCategory,
};