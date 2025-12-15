// backend/server.js

const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

// ROUTES
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products"); // make sure this file exists
const reviewRoutes = require("./routes/reviews");
const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.use("/api/reviews", reviewRoutes);

// Basic root route
app.get("/", (req, res) => res.send("CoffeeShop API running ☕"));

// CONNECT TO MONGODB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

  

// ERROR HANDLING (optional)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send({ message: "Something went wrong!" });
});

// START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} 🚀`));
