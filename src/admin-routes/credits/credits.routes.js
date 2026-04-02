const express = require("express");
const CreditsController = require("./credits.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();

router.post("/list", verifyToken, CreditsController.getList);

router.post(
  "/add",
  verifyToken,
  CreditsController.add
);
router.post(
  "/update",
  verifyToken,
  CreditsController.update
);
router.delete("/remove/:id", verifyToken, CreditsController.delete);
router.get("/detail/:id", verifyToken, CreditsController.details);
module.exports = router;
