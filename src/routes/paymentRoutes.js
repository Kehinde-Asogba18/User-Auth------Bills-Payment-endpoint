const express = require("express");
const {
  initializePayment,
  verifyPayment,
} = require("../controllers/paymentController");
const router = express.Router();

/**
 * @swagger
 * /pay:
 *   post:
 *     summary: Initialize payment
 *     description: Creates a payment transaction and returns payment authorization details
 *     tags:
 *       - Payments
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - amount
 *             properties:
 *               email:
 *                 type: string
 *                 description: Customer email address
 *               amount:
 *                 type: number
 *                 description: Amount to be charged
 *     responses:
 *       200:
 *         description: Payment initialized successfully
 *       400:
 *         description:An error occurred while initializing payment
 */

/**
 * @swagger
 * /verify/{reference}:
 *   get:
 *     summary: Verify payment
 *     description: Verifies payment using transaction reference
 *     tags:
 *       - Payments
 *     parameters:
 *       - in: path
 *         name: reference
 *         required: true
 *         schema:
 *           type: string
 *         description: Payment transaction reference
 *     responses:
 *       200:
 *         description: Payment verified successfully
 *       400:
 *         description: An error occurred while verifying payment
 *       404:
 *         description: Transaction not found
 */

router.post("/pay", initializePayment);
router.get("/verify/:reference", verifyPayment);

module.exports = router;
