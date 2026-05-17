const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/auth.routes");

const app = express();



/*
  Global Middlewares
*/

// Enable frontend/backend communication
app.use(cors());

// Adds security headers
app.use(helmet());

// Logs incoming requests
app.use(morgan("dev"));

// Parse JSON body
app.use(express.json());

app.use("/api/auth", authRoutes);

/*
  Health Check Route
*/
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Notes API is running",
  });
});

module.exports = app;