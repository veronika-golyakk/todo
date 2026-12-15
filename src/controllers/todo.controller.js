const todoService = require("../services/todo.service");

exports.list = (req, res, next) => {
  try {
    res.json(todoService.all(req.user.id));
  } catch (e) {
    next(e);
  }
};
exports.create = (req, res, next) => {
  try {
    res.status(201).json(todoService.create(req.user.id, req.body.title));
  } catch (e) {
    next(e);
  }
};
exports.update = (req, res, next) => {
  try {
    res.json(todoService.update(req.user.id, +req.params.id, req.body));
  } catch (e) {
    next(e);
  }
};
exports.remove = (req, res, next) => {
  try {
    res.json(todoService.remove(req.user.id, +req.params.id));
  } catch (e) {
    next(e);
  }
};
