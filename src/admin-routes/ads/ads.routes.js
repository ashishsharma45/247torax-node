const express = require("express");
const AdsController = require("./ads.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();
const { upload } = require("../../utils/common");

router.post("/publish_list", verifyToken, AdsController.getList);
router.post("/deleted_list", verifyToken, AdsController.getList);
router.post("/pending_list", verifyToken, AdsController.getList);
router.post("/rejected_list", verifyToken, AdsController.getList);
router.post("/expired_list", verifyToken, AdsController.getList);
router.post("/list", verifyToken, AdsController.getList);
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
router.delete("/remove/:id", verifyToken, AdsController.delete);
router.delete("/remove-images/:id", verifyToken, AdsController.deleteImages);
router.get("/detail/:id", verifyToken, AdsController.details);
router.put("/change-status/:id", verifyToken, AdsController.changeStatus);
router.post("/check-unique", AdsController.checkUnique);

router.get("/add-ads", AdsController.adminAddAds);
router.get("/ads-area", AdsController.adsArea);
router.get("/meta-add", AdsController.metaAdd);
router.get("/extra-title", AdsController.extraTitle);

module.exports = router;
