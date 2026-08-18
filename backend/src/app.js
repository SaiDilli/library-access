const express = require("express");
const cors = require("cors");

require("dotenv").config();

const authRoutes =
  require("./routes/authRoutes");

const protectedRoutes =
  require("./routes/protectedRoutes");

const bookRoutes =
  require("./routes/bookRoutes");

const categoryRoutes =
  require("./routes/categoryRoutes");

const bookIssueRoutes =
  require("./routes/bookIssueRoutes");

const bookReservationRoutes =
  require("./routes/bookReservationRoutes");

const digitalResourceRoutes =
  require("./routes/digitalResourceRoutes");

const dashboardRoutes =
  require("./routes/dashboardRoutes");

const userRoutes =
  require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use(
  "/api/auth",
  authRoutes
);

app.use(
  "/api",
  protectedRoutes
);

app.use(
  "/api/books",
  bookRoutes
);

app.use(
  "/api/categories",
  categoryRoutes
);

app.use(
  "/api/issues",
  bookIssueRoutes
);

app.use(
  "/api/reservations",
  bookReservationRoutes
);

app.use(
  "/api/resources",
  digitalResourceRoutes
);

app.use(
  "/api/dashboard",
  dashboardRoutes
);

app.use(
  "/api/users",
  userRoutes
);

app.get("/", (req, res) => {
  res.json({
    message:
      "Library Access API is running",
  });
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});