// models/foodModel.js
const { Schema, model } = require("mongoose");

const FoodSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Food name is required"],
      trim: true,
    },
    img: {
      type: String,
      required: [true, "Food image is required"],
    },
    options: {
      type: [
        {
          half: { type: String, trim: true },
          full: { type: String, trim: true },
          regular: { type: String, trim: true },
          medium: { type: String, trim: true },
          large: { type: String, trim: true },
        },
      ],
      required: [true, "Options are required"],
      _id: false,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category reference is required"],
    },
    msg: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true },
);

const Food = model("Food", FoodSchema);
module.exports = Food;
