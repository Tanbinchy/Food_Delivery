const Food = require("../models/foodModel");
const Order = require("../models/orderModel");

const handleGetFoods = async (req, res, next) => {
  try {
    const search = req.query.search || "";
    const page = Math.max(Number(req.query.page) || 1, 1);
    const limit = Math.min(Number(req.query.limit) || 50, 50);

    const filter = search
      ? { name: { $regex: `^${search}`, $options: "i" } }
      : {};

    const foods = await Food.find(filter)
      .populate("category")
      .sort({ createdAt: -1 })
      .limit(limit)
      .skip((page - 1) * limit);

    const count = await Food.countDocuments(filter);

    return res.status(200).json({
      success: true,
      payload: {
        foods,
        count,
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

const handleOrderFoods = async (req, res) => {
  try {
    const { email, ordered_food, ordered_date } = req.body;

    const newOrder = {
      ordered_date,
      items: ordered_food,
    };

    const existingUser = await Order.findOne({ email });

    if (!existingUser) {
      await Order.create({
        email,
        orders: [newOrder],
      });
    } else {
      await Order.updateOne({ email }, { $push: { orders: newOrder } });
    }

    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

const handleGetOrderFoods = async (req, res) => {
  try {
    const { email } = req.body;

    const userOrders = await Order.findOne({ email });

    if (!userOrders) {
      return res.json({ success: false, orders: [] });
    }

    res.json({
      success: true,
      orders: userOrders.orders,
    });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};

// const handleOrderFoods = async (req, res, next) => {
//   try {
//     const { email, items } = req.body;

//     await Order.findOneAndUpdate(
//       { email },
//       {
//         $push: {
//           orders: {
//             orderedDate: new Date(),
//             items
//           }
//         }
//       },
//       { upsert: true, new: true }
//     );

//     res.json({ success: true });

//   } catch (error) {
//     next(error);
//   }
// };

module.exports = { handleGetFoods, handleOrderFoods, handleGetOrderFoods };
