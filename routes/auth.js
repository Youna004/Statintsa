const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

/**
 * Home
 */
router.get("/", (req, res) => res.redirect("/login"));

/**
 * Register
 */
router.get("/register", (req, res) => res.render("register"));

router.post("/register", async (req, res) => {
    const {
        firstName,
        lastName,
        email,
        password,
        confirmPassword,
        phone,
        country
    } = req.body;

    if (password !== confirmPassword) {
        return res.send("Les mots de passe ne correspondent pas");
    }

    const hashed = await bcrypt.hash(password, 10);

    await User.create({
        firstName,
        lastName,
        email,
        password: hashed,
        phone,
        country
    });

    res.redirect("/login");
});

/**
 * Login
 */
router.get("/login", (req, res) => res.render("login"));

router.post("/login", async (req, res) => {
    const user = await User.findOne({ email: req.body.email });
    if (!user) return res.send("Utilisateur inexistant");

    const ok = await bcrypt.compare(req.body.password, user.password);
    if (!ok) return res.send("Mot de passe incorrect");

    // ✅ session minimale et propre
    req.session.user = {
        id: user._id,
        email: user.email,
        firstName: user.firstName
    };

    // ✅ bonne redirection
    res.redirect("/instagram/dashboard");
});

/**
 * Logout
 */
router.get("/logout", (req, res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    });
});

module.exports = router;
