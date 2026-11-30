const express=require("express");
const router=express.Router();
const authController=require("../controllers/auth-controller");
const {validate}=require("../middlewares/validate_middleware");
const authMiddleware=require("../middlewares/auth-middleware");
const { SignupSchema } = require("../validations/validator_controller");
router.route("/home").get(authController.home);
router.route("/register").post(validate(SignupSchema), authController.register);
router.route("/login").post(authController.login);
router.route("/user").get(authMiddleware, authController.user);

module.exports=router;