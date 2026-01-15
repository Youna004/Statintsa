const express = require("express");
const session = require("express-session");
require("./database");

const authRoutes = require("./routes/auth");
const instaRoutes = require("./routes/instagram");

const app = express();

// View engine
app.set("view engine", "ejs");

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
    secret: "secret123",
    resave: false,
    saveUninitialized: false
}));

// Routes
app.use("/", authRoutes);
app.use("/instagram", instaRoutes);

// Server
app.listen(3000, () => {
    console.log("🚀 http://localhost:3000");
});
