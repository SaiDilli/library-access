const prisma = require("../config/prisma");

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalBooks,
      totalUsers,
      totalStudents,
      totalLibrarians,
      activeIssues,
      overdueIssues,
      totalResources,
    ] = await Promise.all([
      prisma.book.count(),

      prisma.user.count(),

      prisma.user.count({
        where: {
          role: "STUDENT",
        },
      }),

      prisma.user.count({
        where: {
          role: "LIBRARIAN",
        },
      }),

      prisma.bookIssue.count({
        where: {
          status: "ISSUED",
        },
      }),

      prisma.bookIssue.count({
        where: {
          status: "ISSUED",
          dueDate: {
            lt: new Date(),
          },
        },
      }),

      prisma.digitalResource.count(),
    ]);

    const books = await prisma.book.aggregate({
      _sum: {
        totalCopies: true,
        availableCopies: true,
      },
    });

    res.json({
      users: {
        total: totalUsers,
        students: totalStudents,
        librarians: totalLibrarians,
      },
      books: {
        totalTitles: totalBooks,
        totalCopies: books._sum.totalCopies || 0,
        availableCopies: books._sum.availableCopies || 0,
        issuedCopies:
          (books._sum.totalCopies || 0) -
          (books._sum.availableCopies || 0),
      },
      issues: {
        active: activeIssues,
        overdue: overdueIssues,
      },
      digitalResources: totalResources,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);

    res.status(500).json({
      message: "Failed to fetch dashboard statistics",
    });
  }
};
const getRecentIssues = async (req, res) => {
  try {
    const issues = await prisma.bookIssue.findMany({
      include: {
        user: {
          select: {
            id: true,
            name: true,
            studentId: true,
          },
        },
        book: {
          select: {
            id: true,
            title: true,
            author: true,
          },
        },
      },
      orderBy: {
        issueDate: "desc",
      },
      take: 10,
    });

    res.json(issues);
  } catch (error) {
    console.error("Recent issues error:", error);

    res.status(500).json({
      message: "Failed to fetch recent issues",
    });
  }
};
const getPopularBooks = async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      include: {
        issues: true,
      },
    });

    const popularBooks = books
      .map((book) => ({
        id: book.id,
        title: book.title,
        author: book.author,
        issueCount: book.issues.length,
      }))
      .sort((a, b) => b.issueCount - a.issueCount)
      .slice(0, 10);

    res.json(popularBooks);
  } catch (error) {
    console.error("Popular books error:", error);

    res.status(500).json({
      message: "Failed to fetch popular books",
    });
  }
};
const getOverdueBooks = async (req, res) => {
  try {
    const issues = await prisma.bookIssue.findMany({
      where: {
        status: "ISSUED",
        dueDate: {
          lt: new Date(),
        },
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            studentId: true,
          },
        },
        book: {
          select: {
            id: true,
            title: true,
            author: true,
          },
        },
      },
      orderBy: {
        dueDate: "asc",
      },
    });

    const overdueBooks = issues.map((issue) => {
      const dueDate = new Date(issue.dueDate);
      const today = new Date();

      const daysOverdue = Math.ceil(
        (today - dueDate) / (1000 * 60 * 60 * 24)
      );

      return {
        ...issue,
        daysOverdue,
        estimatedFine: daysOverdue * 10,
      };
    });

    res.json(overdueBooks);
  } catch (error) {
    console.error("Overdue books error:", error);

    res.status(500).json({
      message: "Failed to fetch overdue books",
    });
  }
};
module.exports = {
  getDashboardStats,
  getRecentIssues,
  getPopularBooks,
  getOverdueBooks,
};