const express = require("express");
const app = express();
const connectDB = require("./config/db");
const dotenv = require("dotenv").config();
const cors = require("cors");
const authRoute = require("./routes/auth");
const userRoute = require("./routes/users");
const movieRoute = require("./routes/movies");
const listRoute = require("./routes/lists");
const errorMessage = require("./middleware/error");
const cookieParser = require("cookie-parser");

const corsOptions = {
  origin: "http://localhost:5173",
  credentials: true,
};

// middleware
app.use(express.json());
app.use(errorMessage);
app.use(cookieParser());
app.use(cors(corsOptions));

// routes
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/movies", movieRoute);
app.use("/api/lists", listRoute);

// database
connectDB(app);
