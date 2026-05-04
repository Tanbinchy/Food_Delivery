const { Schema, model } = require("mongoose");

const orderItemSchema = new Schema({
  id: String,
  name: String,
  image: String,
  price: Number,
  quantity: Number,
  size: String,
});

const orderSchema = new Schema({
  email: {
    type: String,
    required: true,
    index: true,
  },

  orders: [
    {
      ordered_date: {
        type: String,
        required: true,
      },

      items: [orderItemSchema],
    },
  ],
});

const Order = model("Order", orderSchema);
module.exports = Order;
