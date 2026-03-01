const e = require("express");
const joi = require("joi");

const paymentValidationSchema = joi.object({
    email: joi.string().email().required(),
    amount: joi.number().positive().required()
});

module.exports = {
    paymentValidationSchema
};