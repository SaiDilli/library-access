const prisma = require("../config/prisma");

const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: req.user.userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        studentId: true,
        department: true,
        createdAt: true,
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.json(user);
  } catch (error) {
    console.error(
      "Get current user error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to fetch profile",
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users =
      await prisma.user.findMany({
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          studentId: true,
          department: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    res.json(users);
  } catch (error) {
    console.error(
      "Get users error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to fetch users",
    });
  }
};

const getUserById = async (
  req,
  res
) => {
  try {
    const id = Number(
      req.params.id
    );

    if (Number.isNaN(id)) {
      return res.status(400).json({
        message:
          "Invalid user ID",
      });
    }

    const user =
      await prisma.user.findUnique({
        where: {
          id,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          studentId: true,
          department: true,
          createdAt: true,
        },
      });

    if (!user) {
      return res.status(404).json({
        message:
          "User not found",
      });
    }

    res.json(user);
  } catch (error) {
    console.error(
      "Get user error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to fetch user",
    });
  }
};

const updateUser = async (
  req,
  res
) => {
  try {
    const id = Number(
      req.params.id
    );

    const {
      name,
      department,
      studentId,
    } = req.body;

    const user =
      await prisma.user.update({
        where: {
          id,
        },
        data: {
          name,
          department,
          studentId,
        },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          studentId: true,
          department: true,
          createdAt: true,
        },
      });

    res.json({
      message:
        "User updated successfully",
      user,
    });
  } catch (error) {
    console.error(
      "Update user error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to update user",
    });
  }
};

const deleteUser = async (
  req,
  res
) => {
  try {
    const id = Number(
      req.params.id
    );

    await prisma.user.delete({
      where: {
        id,
      },
    });

    res.json({
      message:
        "User deleted successfully",
    });
  } catch (error) {
    console.error(
      "Delete user error:",
      error
    );

    res.status(500).json({
      message:
        "Failed to delete user",
    });
  }
};

module.exports = {
  getCurrentUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};