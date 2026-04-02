const express = require("express");
const cityController = require("./city.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();

router.post("/list", verifyToken, cityController.getList);

router.post("/add", verifyToken, cityController.add);
router.post("/update", verifyToken, cityController.update);
router.delete("/remove/:id", verifyToken, cityController.delete);
router.get("/detail/:id", verifyToken, cityController.details);
module.exports = router;
