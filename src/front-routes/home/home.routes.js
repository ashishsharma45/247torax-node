const express = require("express");
const HomeController = require("./home.controller");
const { upload } = require("../../utils/common");
const router = express.Router();

router.post("/get-topups", HomeController.getTopups);
router.post("/search", HomeController.getSearch);
router.post("/contact-us", HomeController.AddContactUs);
router.get("/detail/:slug", HomeController.getDetails);
router.post(
  "/doc-uploads",
  upload.fields([{ name: "image", maxCount: 1 }]),
  HomeController.docUpload
);
router.post("/description", HomeController.getDescription);
router.get("/home", HomeController.getHome);
router.get("/list-data", HomeController.getListData);

router.get("/state-city", HomeController.stateCitySyn);

module.exports = router;
