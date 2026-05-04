const User = require("../models/userModel");
const createError = require("http-errors");

const handleGetUsers = async (req, res, next) => {
  try {
    const search = req.query.search || "";
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    const searchRegex = new RegExp(".*" + search + ".*", "i");
    const filter = {
      isAdmin: { $ne: true },
      $or: [
        { name: { $regex: searchRegex } },
        { email: { $regex: searchRegex } },
      ],
    };
    const options = {
      password: 0,
      createdAt: 0,
      updatedAt: 0,
      __v: 0,
    };

    const users = await User.find(filter, options)
      .limit(limit)
      .skip((page - 1) * limit);
    const count = await User.countDocuments(filter);

    if (!users || users.length === 0) throw createError(404, "No user found!");

    return res.status(200).json({
      success: true,
      message: "Users returned successfully",
      count,
      payload: {
        users,
        pagination: {
          totalPages: Math.ceil(count / limit),
          currentPage: page,
          previousPage: page > 1 ? page - 1 : null,
          nextPage: page < Math.ceil(count / limit) ? page + 1 : null,
        },
      },
    });
  } catch (error) {
    next(error);
  }
};

const handleRegisterUser = async (req, res, next) => {
  try {
    const user = { ...req.body };
    const userExists = await User.exists({ email: user.email });
    if (userExists) {
      return res.status(409).json({
        errors: [
          { field: "email", message: "User already exists. Please sign in." },
        ],
      });
    }

    const newUser = await User.create({
      name: user.name,
      email: user.email,
      password: user.password,
      phone: user.phone,
      location: user.location,
    });

    return res.status(201).json({
      message: "User registered successfully",
      payload: { newUser },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { handleGetUsers, handleRegisterUser };
