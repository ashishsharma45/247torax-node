const express = require("express");
const ProductsController = require("./products.controller");
var { verifyToken } = require("../../utils/authentication");
const router = express.Router();
const { upload } = require("../../utils/common");

router.post("/list", verifyToken, ProductsController.getList);

router.post(
  "/add",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  ProductsController.add
);
router.post(
  "/update",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  ProductsController.update
);
router.delete("/remove/:id", verifyToken, ProductsController.delete);
router.get("/detail/:id", verifyToken, ProductsController.details);
module.exports = router;
