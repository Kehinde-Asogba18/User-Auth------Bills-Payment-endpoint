const { wallets, Transactions } = require("../../models");
const { v4: uuidv4 } = require("uuid");

const generateRandomOtp = () => {
  return Math.floor(100000 + Math.random() * 900000);
};

const genReqID = () => {
  const time = new Date();
  return `${time.getFullYear()}${time.getMonth()}${time.getDate()}${time.getHours()}${time.getMinutes()}1234hdhfd`;
};

const checkCusBal = async (amount, customer_id) => {
  const getUser = await wallets.findOne({ where: { customer_id } });

  if (!getUser) {
    throw new Error("wallet not found");
  }

  if (amount > getUser.balance) {
    throw new Error("insufficient fund");
  }
};

const debitCustomer = async (amount, customer_id) => {
  await wallets.decrement(
    {
      balance: amount,
    },
    { where: { customer_id } },
  );
};
const createTransRecord = async (amount, customer_id) => {
  await Transactions.create({
    transaction_id: uuidv4(),
    transaction_reference: uuidv4(),
    customer_id,
    amount,
  });
};

module.exports = {
  generateRandomOtp,
  genReqID,
  checkCusBal,
  debitCustomer,
  createTransRecord,
};
