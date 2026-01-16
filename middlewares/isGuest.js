/*module.exports = function isGuest(req, res, next) {
    if (!req.session.user) {
        return next(); // pas connecté, accès autorisé
    }
    res.redirect("/instagram/dashboard"); // déjà connecté, redirection vers dashboard
};*/

module.exports = function isGuest(req, res, next) {
    if (!req.session.user) {
        return next(); // pas connecté → accès login/register
    }
    res.redirect("/instagram/dashboard"); // déjà connecté
};

