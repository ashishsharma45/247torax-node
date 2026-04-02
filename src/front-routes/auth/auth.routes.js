const express = require("express");
const AuthController = require("./auth.controller");
var { verifyToken } = require("../../utils/authentication");
const { upload } = require("../../utils/common");
const router = express.Router();

router.post("/login",  AuthController.login);
router.post(
  "/register",
  upload.fields([{ name: "image", maxCount: 1 }]),
  AuthController.register
);
router.post("/forgot-password", AuthController.forgotPassword);
router.post("/reset-password", AuthController.resetPassword);
router.post("/set-password", AuthController.setPassword);
router.get("/get-user-details", verifyToken, AuthController.getUserDetails);
router.post(
  "/update-user",
  upload.fields([{ name: "image", maxCount: 1 }]),
  verifyToken,
  AuthController.updateUser
);
router.post("/change-password", verifyToken, AuthController.changePassword);
module.exports = router;
