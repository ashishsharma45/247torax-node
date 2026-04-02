const express = require("express");
const ContactUsController = require("./contactUs.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();

router.post("/list", verifyToken, ContactUsController.getList);

router.delete("/remove/:id", verifyToken, ContactUsController.delete);
router.get("/detail/:id", verifyToken, ContactUsController.details);
module.exports = router;
