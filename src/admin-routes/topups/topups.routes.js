const express = require("express");
const TopupsController = require("./topups.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();
const { upload } = require("../../utils/common");

router.post("/list", verifyToken, TopupsController.getList);

router.post(
  "/add",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  TopupsController.add
);
router.post(
  "/update",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  TopupsController.update
);
router.delete("/remove/:id", verifyToken, TopupsController.delete);
router.get("/detail/:id", verifyToken, TopupsController.details);
module.exports = router;
