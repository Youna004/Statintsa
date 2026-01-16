/*const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const router = express.Router();
const isGuest = require("../middlewares/isGuest");

// pages publiques
router.get("/login", isGuest, (req, res) => res.render("login"));
router.get("/register", isGuest, (req, res) => res.render("register"));



 *Home
router.get("/", (req, res) => res.redirect("/login"));


router.get("/register", (req, res) => res.render("register"));

router.post("/register", async (req, res) => {
    try {
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            phone,
            country
        } = req.body;

        // ✅ Validation basique
        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            return res.send("Tous les champs obligatoires doivent être remplis");
        }

        // ✅ Vérifier correspondance des mots de passe
        if (password !== confirmPassword) {
            return res.send("Les mots de passe ne correspondent pas");
        }

        // ✅ Vérifier si l'email existe déjà
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.send("Email déjà utilisé");
        }

        // ✅ Hash du mot de passe
        const hashed = await bcrypt.hash(password, 10);

        // ✅ Création de l'utilisateur
        await User.create({
            firstName,
            lastName,
            email,
            password: hashed,
            phone,
            country
        });

        res.redirect("/login");
    } catch (err) {
        console.error(err);
        res.send("Erreur lors de l'inscription. Veuillez réessayer.");
    }
});


router.get("/login", (req, res) => res.render("login"));

router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        // ✅ Validation basique
        if (!email || !password) {
            return res.send("Tous les champs sont requis");
        }

        // ✅ Recherche utilisateur
        const user = await User.findOne({ email });
        if (!user) return res.send("Email ou mot de passe incorrect");

        // ✅ Vérification mot de passe
        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.send("Email ou mot de passe incorrect");

        // ✅ Création session sécurisée
        req.session.user = {
            id: user._id,
            email: user.email,
            firstName: user.firstName
        };

        res.redirect("/instagram/dashboard");
    } catch (err) {
        console.error(err);
        res.send("Erreur lors de la connexion. Veuillez réessayer.");
    }
});


router.get("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error(err);
            return res.send("Erreur lors de la déconnexion");
        }
        res.clearCookie("connect.sid"); // ✅ Supprime le cookie côté client
        res.redirect("/login");
    });
});

module.exports = router;*/

const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");

const router = express.Router();

const isGuest = require("../middlewares/isGuest");

// Home
router.get("/", (req, res) => res.redirect("/login"));

// Register
router.get("/register", isGuest, (req, res) => res.render("register"));

router.post("/register", isGuest, async (req, res) => {
    try {
        const { firstName, lastName, email, password, confirmPassword, phone, country } = req.body;

        if (!firstName || !lastName || !email || !password || !confirmPassword) {
            return res.send("Tous les champs obligatoires doivent être remplis");
        }

        if (password !== confirmPassword) {
            return res.send("Les mots de passe ne correspondent pas");
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) return res.send("Email déjà utilisé");

        const hashed = await bcrypt.hash(password, 10);

        await User.create({ firstName, lastName, email, password: hashed, phone, country });

        res.redirect("/login");
    } catch (err) {
        console.error(err);
        res.send("Erreur lors de l'inscription. Veuillez réessayer.");
    }
});

// Login
router.get("/login", isGuest, (req, res) => res.render("login"));

router.post("/login", isGuest, async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) return res.send("Tous les champs sont requis");

        const user = await User.findOne({ email });
        if (!user) return res.send("Email ou mot de passe incorrect");

        const ok = await bcrypt.compare(password, user.password);
        if (!ok) return res.send("Email ou mot de passe incorrect");

        req.session.user = { id: user._id, email: user.email, firstName: user.firstName };

        res.redirect("/instagram/dashboard");
    } catch (err) {
        console.error(err);
        res.send("Erreur lors de la connexion. Veuillez réessayer.");
    }
});

// Logout
router.get("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error(err);
            return res.send("Erreur lors de la déconnexion");
        }
        res.clearCookie("insta-dashboard-session");
        res.redirect("/login");
    });
});

module.exports = router;

