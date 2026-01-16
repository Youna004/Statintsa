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

// Dashboard
router.get("/dashboard", isAuthenticated, (req, res) => {
    res.render("dashboard", { profile: null, error: null });
});

// Recherche Instagram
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

module.exports = router;


