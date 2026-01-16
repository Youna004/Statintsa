/*require("dotenv").config();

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
    name: "insta-dashboard-session",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false, // true en HTTPS
        maxAge: 1000 * 60 * 60 // 1 heure
    }
}));
app.use((req, res, next) => {
    res.locals.user = req.session.user || null; // accessible dans toutes les vues
    next();
});
// Routes
app.use("/", authRoutes);
app.use("/instagram", instaRoutes);

// Server
app.listen(3000, () => {
    console.log("🚀 http://localhost:3000");
});*/


require("dotenv").config();

const express = require("express");
const session = require("express-session");
require("./database"); // connexion DB

const authRoutes = require("./routes/auth");
const instaRoutes = require("./routes/instagram");

const app = express();

// View engine
app.set("view engine", "ejs");

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Sessions sécurisées
app.use(session({
    name: "insta-dashboard-session",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false, // true si HTTPS
        maxAge: 1000 * 60 * 60 // 1 heure
    }
}));

// Middleware global pour toutes les vues
app.use((req, res, next) => {
    res.locals.user = req.session.user || null; // accessible dans tous les EJS
    next();
});

// Routes
app.use("/", authRoutes);
app.use("/instagram", instaRoutes);

// 404
app.use((req, res) => {
    res.status(404).send("Page introuvable");
});

// Server
app.listen(3000, () => {
    console.log("🚀 http://localhost:3000");
});



