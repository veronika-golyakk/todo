const authService = require("../services/auth.service");

exports.register = (req, res, next) => {
  try {
    const user = authService.register(req.body.username, req.body.password);
    res.status(201).json(user);
  } catch (e) {
    next(e);
  }
};

exports.login = (req, res, next) => {
  try {
    const result = authService.login(req.body.username, req.body.password);
    res.json(result);
  } catch (e) {
    next(e);
  }
};
