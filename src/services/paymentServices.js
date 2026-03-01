require("dotenv").config();
const axios = require("axios");

const initializeTransaction = async (data) => {
  const { email, amount } = data;

    const responseFromPaystack = await axios.post(
      "https://api.paystack.co/transaction/initialize",
     {
        email,
        amount,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
     return  responseFromPaystack.data;
  }
 

const verifyTransaction = async (reference) => {
  try {
    const response = await axios.get(
      `https://api.paystack.co/transaction/verify/${reference}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );
    return response.data;
  }
 catch (error) {
    console.log("Error verifying transaction:", error);
  }
}

module.exports = {
  initializeTransaction,
  verifyTransaction,
};
