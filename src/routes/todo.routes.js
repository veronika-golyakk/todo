const { Router } = require("express");
const ctrl = require("../controllers/todo.controller");
const auth = require("../middleware/auth");
const router = Router();

router.use(auth);
router.get("/", ctrl.list);
router.post("/", ctrl.create);
router.patch("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;
