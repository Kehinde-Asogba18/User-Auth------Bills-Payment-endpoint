const {
  // purchaseAirtime,
  getMeterVerified,
  purchaseElectricity,
  purchaseWaecRegistration,
  purchaseWaecResult,
  getVariousDataPlans,
  buyVariousDataPlan,
  // getVariousVariationCode,
  purchaseVariousAirtime,
  getVariousVariationCodes,
  getWaecVariation,
  // getVariousVariationCode,
} = require("../services/billsServices");
const { Users, wallets, Transactions } = require("../../models");
const {
  initializeTransaction,
  verifyTransaction,
} = require("../services/paymentServices");
const { v4: uuidv4 } = require("uuid");
const {
  checkCusBal,
  debitCustomer,
  createTransRecord,
} = require("../utils/utils");


const getVtpassDataPlans = async (req, res) => {
  try {
    const response = await getVariousDataPlans();
    console.log("ress", response);
    res.status(200).json({
      status: true,
      message: "Data plan fetched successfully",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      status: true,
      message: "Data plan fetched failed",
    });
  }
};
const getVtpassVariousDataPlans = async (req, res) => {
  // const {service} = req.params
  try {
    const response = await getVariousDataPlans();
    console.log("ress", response);
    res.status(200).json({
      status: true,
      message: "Data plan fetched successfully",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      status: true,
      message: "Data plan fetched failed",
    });
  }
};

const fetchVariousvariation = async (req, res) => {
  const { service } = req.params;
  try {
    const report = await getVariousVariationCodes(service);
    console.log("why", report);

    if (report.response_description !== "000") {
      return res.status(400).json({
        status: false,
        message: "variation fetch failed",
        error: report.response_description,
      });
    }

    res.status(200).json({
      status: true,
      message: `${service} variation fetched successful`,
      data: report,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "VTpass error",
      error: error?.response?.data || error.message,
    });
  }
};

const buyVtpassVariousDataPlan = async (req, res) => {
  const customer_id = req.id;
  const { amount } = req.body;
  try {
    await checkCusBal(amount, customer_id);
    const response = await buyVariousDataPlan(req.body);
    console.log("aaaaa", response.amount);
    console.log("rrrrr", response);
    if (response.code !== "000") throw new Error("errorr from response");
    await debitCustomer(amount, customer_id);
    await createTransRecord(amount, customer_id);
    res.status(200).json({
      status: true,
      message: "Data successful!!!",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message || "Error!!!",
    });
  }
};

const getVtpassVariousVariationCode = async (req, res) => {
  const { service } = req.params;
  try {
    const response = await getVariousVariationCodes(service);
    console.log("rep", response);
    if (response.response_description !== "000") {
      return res.status(400).json({
        status: false,
        message: "variation fetch failed",
        error: response.response_description,
      });
    }
    res.status(200).json({
      status: true,
      message: "variation code fetched successfully",
      data: response,
    });
  } catch (error) {
    res.status(400).json({
      status: true,
      message: error.message || "variation code fetched failed",
    });
  }
};

const purchaseVtpassVariousAirtime = async (req, res) => {
  try {
    const { amount } = req.body;
    const customer_id = req.id;
    console.log("cessss", customer_id);

    checkCusBal(amount, customer_id);

    const responseFromPurchaseAirtime = await purchaseVariousAirtime(req.body);
    console.log("codddeeee", responseFromPurchaseAirtime);
    if (responseFromPurchaseAirtime.code !== "000")
      throw new Error(' "airtime purchased failed!!"');

    debitCustomer(amount, customer_id);
    createTransRecord(amount, customer_id);

    res.status(200).json({
      status: true,
      message: "Airtime purchased successfully !!",
      data: responseFromPurchaseAirtime,
    });
  } catch (error) {
    console.log("er", error);
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const getVtpassMeterElectricityVerified = async (req, res) => {
  try {
    const verifyMeter = await getMeterVerified(req.body);
    console.log("verrrr", verifyMeter);
    if (verifyMeter.code !== "000")
      throw new Error("invalid meter verification");
    res.status(200).json({
      status: true,
      message: "meter verification successful!!!",
      data: verifyMeter,
    });
  } catch (error) {
    console.log("er", error);
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const electricityPayment = async (req, res) => {
  const { amount } = req.body;
  const customer_id = req.id;
  console.log("ccccc", customer_id);
  try {
    checkCusBal(amount, customer_id);
    const resFromPurchaseElectricity = await purchaseElectricity(req.body);
    if (resFromPurchaseElectricity.code !== "000")
      throw new Error("Electricity Payment Unsuccessful!!!");

    debitCustomer(amount, customer_id);
    createTransRecord(amount, customer_id);
    res.status(200).json({
      status: true,
      message: "Electricity Payment successful!!!",
      data: resFromPurchaseElectricity,
    });
  } catch (error) {
    console.log("er", error);
    res.status(400).json({
      status: false,
      message: "Electricity Payment failed: " + error.message,
    });
  }
};

const responseFromGetVariationCode = async (req, res) => {
  const response = await getVariationCode(req.body);
  console.log("response", response);
  if (response.response_description !== "000")
    throw new Error("Waec Verification failed");
  res.status(200).json({
    status: true,
    message: "waec verification successful",
    data: response,
  });
};

const WaecVerification = async (req, res) => {
  const response = await getWaecVariation(req.body);
  console.log("response", response);
  if (response.response_description !== "000")
    throw new Error("Waec Verification failed");
  res.status(200).json({
    status: true,
    message: "waec verification successful",
    data: response,
  });
};

const purchaseWaecResultPin = async (req, res) => {
  try {
    const response = await purchaseWaecResult(req.body);
    console.log("response", response);
    if (response.code !== "000") throw new Error("Waec Registration failed");
    res.status(200).json({
      status: true,
      message: "Waec Registration successful",
      data: response,
    });
  } catch (error) {
    console.log("er", error);
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};
const completeWaecRegistration = async (req, res) => {
  try {
    const response = await purchaseWaecRegistration(req.body);
    console.log("response", response);
    if (response.code !== "000") throw new Error("Waec Registration failed");
    res.status(200).json({
      status: true,
      message: "Waec Registration successful",
      data: response,
    });
  } catch (error) {
    console.log("er", error);
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const startFundWallet = async (req, res) => {
  const { customer_id } = req.params;
  const { amount } = req.body;

  try {
    const user = await Users.findOne({ where: { customer_id } });
    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }
    const payload = {
      email: user.email,
      amount: amount * 100,
    };
    const responseFromPay = await initializeTransaction(payload);
    if (responseFromPay.status === false) {
      return res.status(400).json({
        status: false,
        message: "wallet intialization failed" || responseFromPay.message,
      });
    }
    res.status(200).json({
      status: true,
      message: "Wallet funding initiated successfully",
      data: responseFromPay.data,
    });
  } catch (error) {
    console.log("err", error)
    res.status(500).json({
      status: false,
      message: "An error occurred while funding wallet" || error.message,
      error: error.message,
    });
  }
};

const completeFundWallet = async (req, res) => {
  // Implementation for completing wallet funding
  const { reference } = req.params;
  console.log("ref", reference);
  try {
    const verifyReference = await Transactions.findOne({
      where: { transaction_reference: reference },
    });
    if (verifyReference) {
      throw new Error("Payment with this reference has been already completed");
    }
    const responsefromVerifyingPayment = await verifyTransaction(reference);
    console.log("res", responsefromVerifyingPayment);
    if (responsefromVerifyingPayment.data.status !== "success") {
      return res.status(400).json({
        status: false,
        message: "wallet funding failed",
        error: responsefromVerifyingPayment.data.gateway_response,
      });
    }
    // Update user's wallet balance
    const user = await Users.findOne({
      where: { email: responsefromVerifyingPayment.data.customer.email },
    });

    await wallets.increment(
      { balance: responsefromVerifyingPayment.data.amount / 100 },
      { where: { customer_id: user.customer_id } },
    );

    await Transactions.create({
      transactions_id: uuidv4(),
      customer_id: user.customer_id,
      transaction_reference: responsefromVerifyingPayment.data.reference,
      amount: responsefromVerifyingPayment.data.amount / 100,
    });

    res.status(200).json({
      status: true,
      message: "Wallet funded successfully",
      data: responsefromVerifyingPayment.data,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while funding wallet" || error.message,
      error: error.message
    });
  }
};

module.exports = {
  getVtpassDataPlans,
  getVtpassVariousVariationCode,
  getVtpassVariousDataPlans,
  buyVtpassVariousDataPlan,
  purchaseVtpassVariousAirtime,
  getVtpassMeterElectricityVerified,
  electricityPayment,
  WaecVerification,
  fetchVariousvariation,
  completeWaecRegistration,
  responseFromGetVariationCode,
  purchaseWaecResultPin,
  startFundWallet,
  completeFundWallet,
};
