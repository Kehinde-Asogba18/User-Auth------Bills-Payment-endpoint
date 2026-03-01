const express = require("express");

const {
  createNewUser,
  loginUser,
  verifyUser,
  updateUser,
  resendOtp,
  startForgetPassword,
  completeForgetPassword,
} = require("../controllers/userController");
const { Authorization } = require("../middleware/Auth");
const router = express.Router();

/**
 * @swagger
 * /signup:
 *   post:
 *     summary: Create a new customer
 *     description: Creates a new user record
 *     tags:
 *       - Customers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - email
 *               - phone
 *               - password
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               email:
 *                 type: string
 *               phone:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Account created successfully
 *       422:
 *         description: Bad request
 */

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login a user
 *     description: login a user
 *     tags:
 *       - Customers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: login successful
 *       400:
 *         description: Bad request
 */

/**
 * @swagger
 * /verify-user/{email}/{otp_code}:
 *   get:
 *     summary: Verify user account
 *     description: Verifies a user using email and OTP code
 *     tags:
 *       - Customers
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *         description: User email address
 *       - in: path
 *         name: otp_code
 *         required: true
 *         schema:
 *           type: string
 *         description: One-time password code
 *     responses:
 *       200:
 *         description: User verified successfully
 *       400:
 *         description: Invalid OTP or email
 */

/**w
 * @swagger
 * /update:
 *   put:
 *     summary: Update user profile
 *     description: Updates authenticated user information
 *     tags:
 *       - Customers
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       200:
 *         description: User details updated successfully
 *       401:
 *         description: An error occurred while updating user details
 */

/**
 * @swagger
 * /resend_otp/{email}:
 *   put:
 *     summary: Resend OTP
 *     description: Resends verification OTP to user email
 *     tags:
 *       - Customers
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: OTP has been resent to your email
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /start_Forget_Password:
 *   post:
 *     summary: Start password reset
 *     description: Sends OTP to user email for password reset
 *     tags:
 *       - Customers
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password reset OTP sent to your emai
 *       404:
 *         description: User not found
 */

/**
 * @swagger
 * /complete_Forget_Password/{email}/{otp_code}:
 *   put:
 *     summary: Complete password reset
 *     description: Verifies OTP and updates user password
 *     tags:
 *       - Customers
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: otp_code
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - new_password
 *             properties:
 *               new_password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Password has been reset successfully
 *       400:
 *         description: Invalid OTP
 */

router.post("/signup", createNewUser);
router.post("/login", loginUser);
router.get("/verify-user/:email/:otp_code", verifyUser);
router.put("/update", Authorization, updateUser);
router.put("/resend_otp/:email", resendOtp);
router.post("/start_Forget_Password", startForgetPassword);
router.put(
  "/complete_Forget_Password/:email/:otp_code",
  completeForgetPassword,
);

module.exports = router;
