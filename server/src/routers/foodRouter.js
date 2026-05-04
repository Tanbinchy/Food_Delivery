const express = require("express");
const {
  handleGetFoods,
  handleOrderFoods,
  handleGetOrderFoods,
} = require("../controllers/foodController");
const foodRouter = express.Router();

foodRouter.get("/", handleGetFoods);
foodRouter.post("/order", handleOrderFoods);
foodRouter.post("/myorders", handleGetOrderFoods);

module.exports = foodRouter;
