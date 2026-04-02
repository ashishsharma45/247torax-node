const express = require("express");
const AdsController = require("./ads.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();
const { upload } = require("../../utils/common");

router.post(
  "/add",
  upload.fields([{ name: "images", maxCount: 7 }]),
  verifyToken,
  AdsController.add
);

router.post(
  "/update",
  upload.fields([{ name: "images", maxCount: 7 }]),
  verifyToken,
  AdsController.update
);
router.post("/get", verifyToken, AdsController.get);
router.post("/check-unique", verifyToken, AdsController.checkUnique);

router.post("/list", verifyToken, AdsController.getList);
router.get("/detail/:id", verifyToken, AdsController.getDetails);
router.post("/razorpay-orders", verifyToken, AdsController.razorpayOrders);
module.exports = router;
