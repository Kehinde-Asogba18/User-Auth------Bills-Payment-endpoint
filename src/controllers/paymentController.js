
const {
  initializeTransaction,
  verifyTransaction,
} = require("../services/paymentServices");
const { paymentValidationSchema } = require("../validations/paymentValidation");

require("dotenv").config();
  
const initializePayment = async (req, res) => {
 const {error, value} = paymentValidationSchema.validate(req.body);
 console.log("valll", value)

 if (error) { 
  console.log("errr", error)
    return res.status(400).json({
      status: false,
      message: error.details[0].message + 'test',
    });
 }  

 try {
  const paymentResponse = await initializeTransaction(value);
  if(paymentResponse.status ===false) {
    return res.status(400).json({
      status: false,
      message: paymentResponse.message,
    });
  }
  res.status(200).json({
    status: true,
    message: "Payment initialized successfully",
    data: paymentResponse.data,
  }); 
 } catch (error) {
  res.status(500).json({
    status: false,
    message: "An error occurred while initializing payment",
    error: error.message,
  });
  }
 }

const verifyPayment = async (req, res) => {
  const { reference } = req.params;
try {
  const responsefromVerifyingPayment = await verifyTransaction(reference);
  if (responsefromVerifyingPayment.status === false) {
    return res.status(400).json({
      status: false,  
      message: responsefromVerifyingPayment.message,
    });
  }
  res.status(200).json({
    status: true,
    message: "Payment verified successfully",
    data: responsefromVerifyingPayment.data,
  });
} catch (error) {
  res.status(500).json({
    status: false,
    message: "An error occurred while verifying payment",
    error: error.message,
  });
}
};

module.exports = {
  initializePayment,
  verifyPayment,
};
