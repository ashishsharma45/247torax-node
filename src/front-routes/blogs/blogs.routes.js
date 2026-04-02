const express = require("express");
const BlogsController = require("./blogs.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();
const { upload } = require("../../utils/common");

router.post("/list", BlogsController.getList);
router.post("/latest-list", BlogsController.getLatestList);

router.get("/detail/:slug", BlogsController.details);
module.exports = router;
