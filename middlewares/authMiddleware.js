/*module.exports = function isAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        return next(); // utilisateur connecté
    }
    res.redirect("/login"); // sinon, rediriger vers login
};*/

module.exports = function isAuthenticated(req, res, next) {
    if (req.session && req.session.user) {
        return next(); // connecté
    }
    res.redirect("/login"); // sinon redirection login
};



