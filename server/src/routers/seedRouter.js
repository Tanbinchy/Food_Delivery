const express = require("express");
const {
  seedUsers,
  seedFoodsAndCategories,
} = require("../controllers/seedController");
const seedRouter = express.Router();

seedRouter.post("/foods", seedFoodsAndCategories);
seedRouter.post("/users", seedUsers);

module.exports = seedRouter;
