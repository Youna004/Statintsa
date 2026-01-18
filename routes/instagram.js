/*const express = require("express");
const router = express.Router();
const { getInstagramProfile } = require("../services/apifyService");
const isAuthenticated = require("../middlewares/authMiddleware");

// Dashboard
router.get("/dashboard", isAuthenticated, (req, res) => {
  res.render("dashboard", {
    profile: null,
    error: null,
    user: req.session.user
  });
});

// Recherche Instagram
router.post("/search", isAuthenticated, async (req, res) => {
  try {
    const { username } = req.body;

    if (!username) {
      return res.render("dashboard", {
        error: "Nom d'utilisateur requis",
        profile: null,
        user: req.session.user
      });
    }

    const profile = await getInstagramProfile(username);

    if (!profile) {
      return res.render("dashboard", {
        error: "Profil introuvable",
        profile: null,
        user: req.session.user
      });
    }

    res.render("dashboard", {
      profile,
      error: null,
      user: req.session.user
    });

  } catch (error) {
    console.error(error);
    res.render("dashboard", {
      error: "Erreur lors de la récupération des données Instagram",
      profile: null,
      user: req.session.user
    });
  }
});

module.exports = router;*/

const express = require("express");
const router = express.Router();
const { getInstagramProfile } = require("../services/apifyService");
const isAuthenticated = require("../middlewares/authMiddleware");

// Dashboard (EJS - pour navigateur)
router.get("/dashboard", isAuthenticated, (req, res) => {
    res.render("dashboard", { profile: null, error: null });
});

// Recherche Instagram (EJS - pour formulaire HTML)
router.post("/search", isAuthenticated, async (req, res) => {
    try {
        const { username } = req.body;

        if (!username) return res.render("dashboard", { error: "Nom d'utilisateur requis", profile: null });

        const profile = await getInstagramProfile(username);

        if (!profile) return res.render("dashboard", { error: "Profil introuvable", profile: null });

        res.render("dashboard", { profile, error: null });
    } catch (err) {
        console.error(err);
        res.render("dashboard", { error: "Erreur lors de la récupération des données Instagram", profile: null });
    }
});

// ===== ROUTES API JSON (pour le frontend React) =====

// API: Récupérer le profil Instagram
router.post("/api/search", isAuthenticated, async (req, res) => {
    try {
        const { username } = req.body;

        if (!username || username.trim() === "") {
            return res.status(400).json({
                success: false,
                error: "Nom d'utilisateur requis"
            });
        }

        const profile = await getInstagramProfile(username.trim());

        if (!profile) {
            return res.status(404).json({
                success: false,
                error: "Profil Instagram introuvable"
            });
        }

        return res.status(200).json({
            success: true,
            profile: profile
        });

    } catch (error) {
        console.error("Erreur API Instagram:", error);
        return res.status(500).json({
            success: false,
            error: "Erreur lors de la récupération des données Instagram"
        });
    }
});

module.exports = router;
