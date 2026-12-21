const express = require("express");
const connectDB = require("./config/db");
const bagRoutes = require("./routes/bagRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();
connectDB(); // Connect to MongoDB

app.use(express.json());
app.use(express.static("public"));

// 1. Array-based MVC routes (/api/bags)
app.use("/api/bags", bagRoutes);

// 2. MongoDB-based MVCDB & MVCDBView routes (/api/reviews)
app.use("/api/reviews", reviewRoutes);

// 3. Error & 404 Middlewares
app.use(notFound);
app.use(errorHandler);

app.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);
