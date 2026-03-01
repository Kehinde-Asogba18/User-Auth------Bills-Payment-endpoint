const Joi = require("joi");

const signupSchema = Joi.object({
  first_name: Joi.string().min(3).max(30).required().messages({
    "string.base": `first_name should be a type of 'text'`,
    "string.empty": `first_name cannot be an empty field`,
    "string.min": `first_name should have a minimum length of 3 characters`,
    "string.max": `first_name should have a maximum length of 30 characters`,
    "any.required": `first_name is a required field`,
  }),
  last_name: Joi.string().min(3).max(30).required().messages({
    "string.base": `last_name should be a type of 'text'`,
    "string.empty": `last_name cannot be an empty field`,
    "string.min": `last_name should have a minimum length of 3 characters`,
    "string.max": `last_name should have a maximum length of 30 characters`,
    "any.required": `last_name is a required`,
  }),

  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "string.email": `email format is invalid`,
      "string.empty": `email cannot be an empty field`,
      "any.required": `email is a required`,
    }),

  phone: Joi.string().required().messages({
    "string.empty": `phone cannot be an empty field`,
    "any.required": `phone is a required`,
  }),

  password: Joi.string().min(6).required().messages({
    "string.empty": `password cannot be an empty`,
    "string.min": `password should have a minimum length of 6 characters`,
    "any.required": `password is a required`,
  }),
});

const updateUserSchema = Joi.object({
  first_name: Joi.string().min(3).max(30).messages({
    "string.base": `first_name should be a type of 'text'`,
    "string.empty": `first_name cannot be an empty field`,
    "string.min": `first_name should have a minimum length of 3 characters`,
    "string.max": `first_name should have a maximum length of 30 characters`,
  }),
  last_name: Joi.string().min(3).max(30).messages({
    "string.base": `last_name should be a type of 'text'`,
    "string.empty": `last_name cannot be an empty field`,
    "string.min": `last_name should have a minimum length of 3 characters`,
    "string.max": `last_name should have a maximum length of 30 characters`,
  }),

  phone: Joi.string().messages({
    "string.empty": `phone cannot be an empty field`,
  }),
});

const loginSchema = Joi.object({
  email: Joi.string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .required()
    .messages({
      "string.email": `email format is invalid`,
      "string.empty": `email cannot be an empty field`,
      "any.required": `email is a required`,
    }),
  password: Joi.string().min(6).required().messages({
    "string.empty": `password cannot be an empty`,
    "string.min": `password should have a minimum length of 6 characters`,
    "any.required": `password is a required`,
  }),
});

module.exports = {
  signupSchema,
  loginSchema,
  updateUserSchema,
};
