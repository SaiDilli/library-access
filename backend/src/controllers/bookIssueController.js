const prisma = require("../config/prisma");

const calculateFine = (
  dueDate,
  returnDate = new Date()
) => {
  const due = new Date(dueDate);

  const returned =
    new Date(returnDate);

  if (returned <= due) {
    return 0;
  }

  const millisecondsPerDay =
    1000 * 60 * 60 * 24;

  const overdueDays = Math.ceil(
    (returned - due) /
      millisecondsPerDay
  );

  return overdueDays * 10;
};

const issueBook = async (
  req,
  res
) => {
  try {
    const { bookId, dueDate } =
      req.body;

    const userId =
      req.user.userId;

    if (!bookId || !dueDate) {
      return res.status(400).json({
        message:
          "Book ID and due date are required",
      });
    }

    const parsedBookId =
      Number(bookId);

    if (
      Number.isNaN(parsedBookId)
    ) {
      return res.status(400).json({
        message:
          "Invalid book ID",
      });
    }

    const parsedDueDate =
      new Date(dueDate);

    if (
      Number.isNaN(
        parsedDueDate.getTime()
      )
    ) {
      return res.status(400).json({
        message:
          "Invalid due date",
      });
    }

    if (
      parsedDueDate <= new Date()
    ) {
      return res.status(400).json({
        message:
          "Due date must be in the future",
      });
    }

    const book =
      await prisma.book.findUnique({
        where: {
          id: parsedBookId,
        },
      });

    if (!book) {
      return res.status(404).json({
        message:
          "Book not found",
      });
    }

    if (
      book.availableCopies <= 0
    ) {
      return res.status(400).json({
        message:
          "No copies of this book are currently available",
      });
    }

    const existingIssue =
      await prisma.bookIssue.findFirst(
        {
          where: {
            userId,
            bookId:
              parsedBookId,
            status: "ISSUED",
          },
        }
      );

    if (existingIssue) {
      return res.status(400).json({
        message:
          "You already have this book issued",
      });
    }

    const issue =
      await prisma.$transaction(
        async (tx) => {
          const newIssue =
            await tx.bookIssue.create(
              {
                data: {
                  userId,
                  bookId:
                    parsedBookId,
                  dueDate:
                    parsedDueDate,
                },
              }
            );

          await tx.book.update({
            where: {
              id: parsedBookId,
            },
            data: {
              availableCopies: {
                decrement: 1,
              },
            },
          });

          return newIssue;
        }
      );

    res.status(201).json({
      message:
        "Book issued successfully",
      issue,
    });
  } catch (error) {
    console.error(
      "Issue book error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to issue book",
    });
  }
};

const returnBook = async (
  req,
  res
) => {
  try {
    const issueId = Number(
      req.params.id
    );

    const userId =
      req.user.userId;

    if (
      Number.isNaN(issueId)
    ) {
      return res.status(400).json({
        message:
          "Invalid issue ID",
      });
    }

    const issue =
      await prisma.bookIssue.findUnique(
        {
          where: {
            id: issueId,
          },
        }
      );

    if (!issue) {
      return res.status(404).json({
        message:
          "Issue record not found",
      });
    }

    if (
      issue.userId !== userId
    ) {
      return res.status(403).json({
        message:
          "You can only return books issued to you",
      });
    }

    if (
      issue.status ===
      "RETURNED"
    ) {
      return res.status(400).json({
        message:
          "Book has already been returned",
      });
    }

    const returnedIssue =
      await prisma.$transaction(
        async (tx) => {
          const updatedIssue =
            await tx.bookIssue.update(
              {
                where: {
                  id: issueId,
                },
                data: {
                  status:
                    "RETURNED",
                  returnDate:
                    new Date(),
                },
              }
            );

          await tx.book.update({
            where: {
              id: issue.bookId,
            },
            data: {
              availableCopies: {
                increment: 1,
              },
            },
          });

          const reservation =
            await tx.bookReservation.findFirst(
              {
                where: {
                  bookId:
                    issue.bookId,
                  status:
                    "PENDING",
                },
                orderBy: {
                  createdAt:
                    "asc",
                },
              }
            );

if (reservation) {
  console.log(
    `Reserved book ${issue.bookId} is now available for user ${reservation.userId}`
  );
}

          return updatedIssue;
        }
      );

    res.json({
      message:
        "Book returned successfully",
      issue: returnedIssue,
    });
  } catch (error) {
    console.error(
      "Return book error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to return book",
    });
  }
};

const getMyIssues = async (
  req,
  res
) => {
  try {
    const userId =
      req.user.userId;

    const issues =
      await prisma.bookIssue.findMany(
        {
          where: {
            userId,
          },
          include: {
            book: true,
          },
          orderBy: {
            issueDate: "desc",
          },
        }
      );

    res.json(issues);
  } catch (error) {
    console.error(
      "Get my issues error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to fetch your issued books",
    });
  }
};

const getMyActiveIssues =
  async (req, res) => {
    try {
      const userId =
        req.user.userId;

      const issues =
        await prisma.bookIssue.findMany(
          {
            where: {
              userId,
              status:
                "ISSUED",
            },
            include: {
              book: true,
            },
            orderBy: {
              dueDate: "asc",
            },
          }
        );

      res.json(issues);
    } catch (error) {
      console.error(
        "Get active issues error:",
        error
      );

      res.status(500).json({
        message:
          "Failed to fetch active issued books",
      });
    }
  };

const getOverdueIssues =
  async (req, res) => {
    try {
      const today =
        new Date();

      const issues =
        await prisma.bookIssue.findMany(
          {
            where: {
              status:
                "ISSUED",
              dueDate: {
                lt: today,
              },
            },
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  email: true,
                  studentId:
                    true,
                },
              },
              book: true,
            },
            orderBy: {
              dueDate: "asc",
            },
          }
        );

      const issuesWithFine =
        issues.map(
          (issue) => ({
            ...issue,
            fine:
              calculateFine(
                issue.dueDate
              ),
          })
        );

      res.json(
        issuesWithFine
      );
    } catch (error) {
      console.error(
        "Get overdue issues error:",
        error
      );

      res.status(500).json({
        message:
          "Failed to fetch overdue books",
      });
    }
  };

const getAllIssues = async (
  req,
  res
) => {
  try {
    const issues =
      await prisma.bookIssue.findMany(
        {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                studentId:
                  true,
              },
            },
            book: true,
          },
          orderBy: {
            issueDate: "desc",
          },
        }
      );

    res.json(issues);
  } catch (error) {
    console.error(
      "Get all issues error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to fetch issued books",
    });
  }
};

module.exports = {
  issueBook,
  returnBook,
  getMyIssues,
  getMyActiveIssues,
  getOverdueIssues,
  getAllIssues,
};  