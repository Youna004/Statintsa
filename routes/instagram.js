const express = require("express");
const axios = require("axios");

const router = express.Router();

/* =========================
   Middleware d'authentification
========================= */
function isAuthenticated(req, res, next) {
    if (!req.session.user) {
        return res.redirect("/login");
    }
    next();
}

/* =========================
   Dashboard
========================= */
router.get("/dashboard", isAuthenticated, (req, res) => {
    res.render("dashboard", { profile: null });
});

/* =========================
   Recherche Instagram
========================= */
router.post("/search", isAuthenticated, async (req, res) => {
    try {
        const url = `https://www.instagram.com/${req.body.username}/?__a=1&__d=dis`;

        const response = await axios.get(url, {
            headers: {
                "User-Agent": "Mozilla/5.0"
            }
        });

        const user = response.data.graphql.user;

        res.render("dashboard", {
            profile: {
                username: user.username,
                bio: user.biography,
                pic: user.profile_pic_url_hd,
                followers: user.edge_followed_by.count,
                posts: user.edge_owner_to_timeline_media.edges
            }
        });
    } catch (error) {
        console.error(error.message);
        res.send("Profil introuvable ou bloqué");
    }
});

module.exports = router;


