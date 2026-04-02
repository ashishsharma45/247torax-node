const express = require("express");
const CreditsController = require("./credits.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();


router.post("/get",verifyToken, CreditsController.get);
router.post("/purchase",verifyToken, CreditsController.creditsPurchase);


module.exports = router;
