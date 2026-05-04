const { foodData, userData, foodCategory } = require("../initialData");
const Category = require("../models/categoryModel");
const Food = require("../models/foodModel");
const User = require("../models/userModel");

const seedFoodsAndCategories = async (req, res, next) => {
  try {
    await Food.deleteMany({});
    await Category.deleteMany({});

    // 1️⃣ Insert categories first
    const insertedCategories = await Category.insertMany(
      foodCategory.categories,
    );

    // 2️⃣ Build lookup map
    const categoryMap = {};
    insertedCategories.forEach((cat) => {
      categoryMap[cat.name] = cat._id;
    });

    // 3️⃣ Replace string with ObjectId
    const foodsWithIds = foodData.foods.map((food) => ({
      ...food,
      category: categoryMap[food.category],
    }));

    // 4️⃣ Insert foods
    const insertedFoods = await Food.insertMany(foodsWithIds);

    res.status(201).json({
      success: true,
      message: "Seeding successful",
      foodsCount: insertedFoods.length,
      categoriesCount: insertedCategories.length,
    });
  } catch (error) {
    next(error);
  }
};

const seedUsers = async (req, res, next) => {
  try {
    await User.deleteMany({});
    const insertedUsers = await User.insertMany(userData.users);
    return res.status(201).json({
      success: true,
      message: "User data seeded successfully",
      count: insertedUsers.length,
      data: insertedUsers,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { seedFoodsAndCategories, seedUsers };
