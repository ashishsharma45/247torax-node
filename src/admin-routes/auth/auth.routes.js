const express = require("express");
const AuthController = require("./auth.controller");
var { verifyToken } = require("../../utils/authentication");
const { upload } = require("../../utils/common");
const router = express.Router();

router.post("/login", AuthController.login);
router.post("/forgot-password", AuthController.forgotPassword);
router.post("/reset-password", AuthController.resetPassword);
router.get("/user-details", verifyToken, AuthController.getUserDetails);
router.post(
  "/update-user-details",
  verifyToken,
  upload.fields([{ name: "profile_picture", maxCount: 1 }]),
  AuthController.updateUserDetails
);
router.post("/logout", verifyToken, AuthController.logout);
router.post("/change-password", verifyToken, AuthController.changePassword);
module.exports = router;
