const express = require("express");
const BlogsController = require("./blogs.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();
const { upload } = require("../../utils/common");

router.post("/list", verifyToken, BlogsController.getList);

router.post(
  "/add",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  BlogsController.add
);
router.post(
  "/update",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  BlogsController.update
);
router.post("/check-unique", BlogsController.checkUnique);

router.delete("/remove/:id", verifyToken, BlogsController.delete);
router.get("/detail/:id", verifyToken, BlogsController.details);
module.exports = router;
