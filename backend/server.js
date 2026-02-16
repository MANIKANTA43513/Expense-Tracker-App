const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const txRoutes = require("./routes/transactions");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ ROOT ROUTE MUST BE HERE
app.get("/", (req, res) => {
  res.send("Expense Tracker API is running successfully");
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Mongo Connected"))
  .catch(err => console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/transactions", txRoutes);

app.listen(process.env.PORT || 5000, () =>
  console.log("Server Running")
);
