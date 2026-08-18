const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const prisma = require("../config/prisma");

const register = async (req, res) => {
  try {
    const {
      registrationNumber,
      name,
      year,
      branch,
      section,
      phoneNumber,
      email,
      password,
    } = req.body;

    if (
      !registrationNumber ||
      !name ||
      !year ||
      !branch ||
      !section ||
      !phoneNumber ||
      !email ||
      !password
    ) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const existingEmail =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (existingEmail) {
      return res.status(409).json({
        message:
          "Email already exists",
      });
    }

    const existingRegistration =
      await prisma.user.findUnique({
        where: {
          registrationNumber,
        },
      });

    if (existingRegistration) {
      return res.status(409).json({
        message:
          "Registration number already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await prisma.user.create({
        data: {
          registrationNumber,
          name,
          year,
          branch,
          section,
          phoneNumber,
          email,
          password:
            hashedPassword,
        },
      });

    res.status(201).json({
      message:
        "Registration successful",
      user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Internal server error",
    });
  }
};

const login = async (req, res) => {
  try {
    const {
      registrationNumber,
      password,
    } = req.body;

    const user =
      await prisma.user.findUnique({
        where: {
          registrationNumber,
        },
      });

    if (!user) {
      return res.status(401).json({
        message:
          "Invalid credentials",
      });
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {
      return res.status(401).json({
        message:
          "Invalid credentials",
      });
    }

    const token = jwt.sign(
      {
        userId: user.id,
        role: user.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.json({
      token,
      user,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message:
        "Internal server error",
    });
  }
};

module.exports = {
  register,
  login,
};