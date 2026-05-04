const User = require("../models/userModel");
const createError = require("http-errors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const handleLogin = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) throw createError(404, "User not found with this email!");
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) throw createError(401, "Password did not matched!");
    if (user.isBanned) throw createError(403, "You are banned...!");

    const authToken = jwt.sign({ user }, "ThisIsTheDemoSecretKey");
    console.log(authToken);

    return res.status(200).json({
      message: "User logged in successfully",
      payload: { authToken },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { handleLogin };
