const express = require("express");
const {
  electricityPayment,
  WaecVerification,
  completeWaecRegistration,
  purchaseWaecResultPin,
  startFundWallet,
  completeFundWallet,
  getVtpassMeterElectricityVerified,
  getVtpassVariousDataPlans,
  buyVtpassVariousDataPlan,
  purchaseVtpassVariousAirtime,
  getVtpassDataPlans,
  fetchVariousvariation,
  getVtpassVariousVariationCode,
} = require("../controllers/billsPaymentController");
const { Authorization } = require("../middleware/Auth");
const router = express.Router();

/**
 * @swagger
 * /meter/payment:
 *   post:
 *     summary: Pay electricity bill
 *     description: Allows an authenticated user to make electricity bill payment for a verified meter.
 *     tags:
 *       - Electricity
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serviceID:
 *                 type: string
 *                 example: ikeja-electric
 *               billersCode:
 *                 type: string
 *               variation_code:
 *                 type: string
 *               amount:
 *                 type: number
 *               phone:
 *                 type: string
 *             required:
 *               - serviceID
 *               - billersCode
 *               - variation_code
 *               - amount
 *               - phone
 *     responses:
 *       200:
 *         description: Electricity payment successful.
 *       400:
 *         description: Electricity Payment failed.
 *       401:
 *         description: Unauthorized. Invalid or missing token.
 *       500:
 *         description: Internal server error.
 */


/**
 * @swagger
 * /meter/verify:
 *   post:
 *     summary: Verify electricity meter
 *     description: Verifies an electricity meter number before proceeding with payment.
 *     tags:
 *       - Electricity
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serviceID:
 *                 type: string
 *                 example: ikeja-electric
 *               billersCode:
 *                 type: string
 *                 example: 12345678901
 *               type:
 *                 type: string
 *                 example: prepaid
 *             required:
 *               - serviceID
 *               - billersCode
 *               - type
 *     responses:
 *       200:
 *         description: Meter verified successfully.
 *       400:
 *         description: Invalid meter details supplied.
 *       404:
 *         description: Meter not found.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /airtime_purchase:
 *   post:
 *     summary: Purchase airtime
 *     description: Allows an authenticated user to purchase airtime for a specified phone number.
 *     tags:
 *       - Airtime
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serviceID:
 *                 type: string
 *                 example: mtn
 *               amount:
 *                 type: number
 *                 example: 1000
 *               phone:
 *                 type: string
 *                 example: 08012345678
 *             required:
 *               - serviceID
 *               - amount
 *               - phone
 *     responses:
 *       200:
 *         description: Airtime purchased successfully.
 *       400:
 *         description: Invalid request data.
 *       401:
 *         description: Unauthorized. Invalid or missing token.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /get-variation-plans/{service}:
 *   get:
 *     summary: Retrieve various variation plans by service
 *     description: Fetches available variation plans based on the selected service (e.g., mtn-data, airtel-data).
 *     tags:
 *       - Variations
 *     parameters:
 *       - in: path
 *         name: service
 *         required: true
 *         schema:
 *           type: string
 *         description: Service identifier for the variation plans.
 *     responses:
 *       200:
 *         description: Variation plans retrieved successfully.
 *       400:
 *         description: Invalid service parameter.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /buy-data-plans:
 *   post:
 *     summary: Purchase a data plan
 *     description: Allows an authenticated user to purchase a data plan using a selected variation code.
 *     tags:
 *       - Data Plans
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               serviceID:
 *                 type: string
 *               billersCode:
 *                 type: string
 *               variation_code:
 *                 type: string
 *               amount:
 *                 type: number
 *                 example: 1000
 *               phone:
 *                 type: string
 *             required:
 *               - serviceID
 *               - billersCode
 *               - variation_code
 *               - amount
 *               - phone
 *     responses:
 *       200:
 *         description: Data plan purchased successfully.
 *       400:
 *         description: Invalid request data.
 *       401:
 *         description: Unauthorized. Invalid or missing token.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /get-data-plans:
 *   get:
 *     summary: Retrieve available data plans
 *     description: Fetches all available data plans including their pricing, validity, and variation codes.
 *     tags:
 *       - Data Plans
 *     responses:
 *       200:
 *         description: Data plan fetched successfully.
 *       400:
 *        description: Data plan fetched failed.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /get-various-data-plans:
 *   get:
 *     summary: Retrieve various data plan categories
 *     description: Fetches all available data plan categories and their variations from the VTpass service.
 *     tags:
 *       - Data Plans
 *     responses:
 *       200:
 *         description: Data plan fetched successfully.
 *       400:
 *         description: Data plan fetched failed.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /complete-fund-wallet/{reference}:
 *   get:
 *     summary: complete wallet payment
 *     description: Verifies the status of a wallet funding transaction using the transaction reference.
 *     tags:
 *       - Wallet
 *     parameters:
 *       - in: path
 *         name: reference
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique transaction reference generated during wallet funding
 *     responses:
 *       200:
 *         description: Wallet funded successfully.
 *       400:
 *         description:An error occurred while funding wallet.
 *       404:
 *         description: Transaction not found.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /start-fund-wallet/{customer_id}:
 *   post:
 *     summary: Start wallet funding
 *     description: Initiates wallet funding for a customer using the specified amount.
 *     tags:
 *       - Wallet
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: customer_id
 *         required: true
 *         schema:
 *           type: string
 *         description: Unique identifier of the customer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               amount:
 *                 type: number
 *             required:
 *               - amount
 *     responses:
 *       200:
 *         description: Wallet funding initiated successfully.
 *       400:
 *         description: An error occurred while funding wallet.
 *       401:
 *         description: Unauthorized. Invalid or missing token.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /waec/result-pin:
 *   post:
 *     summary: Purchase WAEC result pin
 *     description: Allows a user to purchase a WAEC result pin to check examination results.
 *     tags:
 *       - WAEC
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               variation_code:
 *                 type: string
 *               phone:
 *                 type: string
 *                 example: 08012345678

 *             required:
 *               - variation_code
 *               - phone
 *     responses:
 *       200:
 *         description: WAEC result pin purchased successfully.
 *       400:
 *         description: Invalid request data.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /waec-complete:
 *   post:
 *     summary: Complete WAEC registration
 *     description: Submits the final WAEC registration details for a student.
 *     tags:
 *       - WAEC
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               variation_code:
 *                 type: string
 *               phone:
 *                 type: string
 *             required:
 *               - variation_code
 *               - phone
 *     responses:
 *       200:
 *         description: WAEC registration completed successfully.
 *       400:
 *         description: Invalid registration data.
 *       500:
 *         description: Internal server error.
 */

/**
 * @swagger
 * /get-variation_code/{service}:
 *   get:
 *     summary: Get variation codes by service
 *     description: Retrieves all available variation codes for a specific service (e.g., data, airtime, electricity).
 *     tags:
 *       - Variations
 *     parameters:
 *       - in: path
 *         name: service
 *         required: true
 *         schema:
 *           type: string
 *         description: Service identifier to fetch variation codes
 *         example: mtn-data
 *     responses:
 *       200:
 *         description:variation code fetched successfully.
 *       400:
 *         description: variation code fetched failed.
 *       404:
 *         description: Service not found.
 *       500:
 *         description: Internal server error.
 */
router.get("/get-various-data-plans", getVtpassVariousDataPlans);
router.get("/get-data-plans", getVtpassDataPlans);
router.post("/buy-data-plans", Authorization, buyVtpassVariousDataPlan);
router.get("/get-variation-plans/:service", fetchVariousvariation);
router.post("/airtime_purchase",Authorization, purchaseVtpassVariousAirtime)
router.post("/meter/verify",getVtpassMeterElectricityVerified)
router.post("/meter/payment", Authorization, electricityPayment)
router.get("/waec-verify", WaecVerification)
router.get("/get-variation_code/:service", getVtpassVariousVariationCode)
router.post("/waec-complete", completeWaecRegistration)
router.post("/waec/result-pin", purchaseWaecResultPin)
router.post("/start-fund-wallet/:customer_id", startFundWallet);
router.get("/complete-fund-wallet/:reference", completeFundWallet);

// router.post("/meter/payment", electricityPayment)

module.exports = router;
