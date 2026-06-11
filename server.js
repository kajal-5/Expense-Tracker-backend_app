const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const expenseRoutes = require("./routes/expenses");
const authRoutes = require("./routes/auth");

// Use routes
app.use("/expenses", expenseRoutes);
app.use("/", authRoutes);

// MongoDB Connection


mongoose
  .connect(
    "mongodb+srv://kajal_db:kajal123@cluster0.jpyfhf9.mongodb.net/ExpenseTracker?retryWrites=true&w=majority&appName=Cluster0"
  )
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.log(err);
  });

// Server start
app.listen(4000, () => {
  console.log("Server running on port 4000");
});