const express = require("express");
const {
  handleRegisterUser,
  handleGetUsers,
} = require("../controllers/userController");
const {
  userRegistrationValidation,
  userLoginValidation,
} = require("../validators/authValidator");
const { runValidation } = require("../validators");
const { handleLogin } = require("../controllers/authController");
const userRouter = express.Router();

userRouter.get("/", handleGetUsers);
userRouter.post(
  "/register",
  userRegistrationValidation,
  runValidation,
  handleRegisterUser,
);
userRouter.post("/login", userLoginValidation, runValidation, handleLogin);

module.exports = userRouter;
