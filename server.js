const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const projectRoutes = require("./routes/projectRoutes");
dotenv.config();
connectDB();

const app = express();

app.use(express.json());

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);

// TEST
app.get("/", (req, res) => {
  res.send("Backend + MongoDB OK 🚀");
});

// START SERVER
app.listen(process.env.PORT, () => {
  console.log(`Serveur lancé sur port ${process.env.PORT} 🚀`);
});