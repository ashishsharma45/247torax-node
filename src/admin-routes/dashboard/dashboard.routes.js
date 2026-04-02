const express = require("express");
const DashboardController = require("./dashboard.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();

router.get("/counter", verifyToken, DashboardController.getCounter);
module.exports = router;
