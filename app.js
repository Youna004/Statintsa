require("dotenv").config();

const express = require("express");
const session = require("express-session");
const cors = require("cors");
require("./database");

const authRoutes = require("./routes/auth");
const instaRoutes = require("./routes/instagram");


const app = express();

// View engine
app.set("view engine", "ejs");

// CORS (frontend React)
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Sessions
app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));

// User global
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// Routes
app.use("/", authRoutes);
app.use("/instagram", instaRoutes);

// Server
app.listen(3000, () => {
  console.log(" http://localhost:3000");
});
