require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
(async () => {
  try {
    await connectDB();
    const server = app.listen(process.env.PORT || 5000, () => console.log("StudyNest API started"));
    process.on("unhandledRejection", err => { console.error(err); server.close(() => process.exit(1)); });
  } catch (err) { console.error("Startup failed:", err.message); process.exit(1); }
})();
