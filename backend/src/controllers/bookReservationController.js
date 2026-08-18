const prisma = require("../config/prisma");

const createReservation = async (
  req,
  res
) => {
  try {
    const userId = req.user.userId;

    const { bookId } = req.body;

    const book =
      await prisma.book.findUnique({
        where: {
          id: Number(bookId),
        },
      });

    if (!book) {
      return res.status(404).json({
        message: "Book not found",
      });
    }

    if (book.availableCopies > 0) {
      return res.status(400).json({
        message:
          "Book is available. Issue it instead of reserving it.",
      });
    }

    const existing =
      await prisma.bookReservation.findFirst(
        {
          where: {
            userId,
            bookId: Number(bookId),
            status: "PENDING",
          },
        }
      );

    if (existing) {
      return res.status(409).json({
        message:
          "Book already reserved",
      });
    }

    const reservation =
      await prisma.bookReservation.create(
        {
          data: {
            userId,
            bookId: Number(bookId),
          },
          include: {
            book: true,
          },
        }
      );

    res.status(201).json({
      message:
        "Book reserved successfully",
      reservation,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Failed to reserve book",
    });
  }
};

const getMyReservations =
  async (req, res) => {
    try {
      const reservations =
        await prisma.bookReservation.findMany(
          {
            where: {
              userId:
                req.user.userId,
            },
            include: {
              book: true,
            },
            orderBy: {
              createdAt: "desc",
            },
          }
        );

      res.json(reservations);
    } catch (error) {
      console.error(error);

      res.status(500).json({
        message:
          "Failed to fetch reservations",
      });
    }
  };

const cancelReservation =
  async (req, res) => {
    try {
      await prisma.bookReservation.update(
        {
          where: {
            id: Number(
              req.params.id
            ),
          },
          data: {
            status: "CANCELLED",
          },
        }
      );

      res.json({
        message:
          "Reservation cancelled",
        });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        message:
          "Failed to cancel reservation",
      });
    }
  };

module.exports = {
  createReservation,
  getMyReservations,
  cancelReservation,
};