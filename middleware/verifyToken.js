const jwt = require("jsonwebtoken");

const verify = async (req, res, next) => {
  const token = req.cookies.auth;

  if (token) {
    jwt.verify(token, process.env.SECRET_KEY, (err, user) => {
      err && res.status(403).json("Token is invalid!");
      req.user = user;
      next();
    });
  } else {
    res.status(401).json("Access is forbidden. No tokens Provided.");
  }
};

module.exports = verify;
