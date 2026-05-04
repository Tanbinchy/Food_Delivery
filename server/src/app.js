require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const createError = require("http-errors");
const seedRouter = require("./routers/seedRouter");
const foodRouter = require("./routers/foodRouter");
const userRouter = require("./routers/userRouter");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: [process.env.FRONTEND_URL],
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true,
  }),
);

app.use("/api/seed", seedRouter);
app.use("/api/foods", foodRouter);
app.use("/api/users", userRouter);

app.use((req, res, next) => next(createError(404, "Not Found!")));
app.use((err, req, res, next) => {
  const statusCode = err.status || 500;
  res.status(statusCode).json({
    success: false,
    statusCode,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
