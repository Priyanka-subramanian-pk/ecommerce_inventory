const router = require("express").Router();
const ctrl = require("./inventory.controller");


router.post("/", ctrl.create);
router.post("/reserve", ctrl.reserveStock);
router.put("/:id", ctrl.update);
router.delete("/:id", ctrl.remove);

module.exports = router;