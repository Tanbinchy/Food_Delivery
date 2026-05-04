const app = require("./app");
const connectDB = require("./config/dbConnect");
const PORT = process.env.PORT;

app.listen(PORT, async () => {
  console.log(`SERVER RUNNING AT :- http://localhost:${PORT}...`);
  await connectDB();
});
