const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { signupSchema, loginSchema, updateUserSchema } = require("../validations/userValidations");
const { Users, wallets, Otps } = require("../../models");
const { generateRandomOtp } = require("../utils/utils");
const { SendMailToUser } = require("../services/emailServices");

const createNewUser = async (req, res) => {
  const { error, value } = signupSchema.validate(req.body);

  if (error) throw new Error(error.details[0].message);
  try {
    const ExistingUser = await Users.findAll({ where: { email: value.email } });
    // console.log("user", Users);
    console.log("sssss", ExistingUser);
    if (ExistingUser.length > 0) {
       res.status(400).json({
      status: false,
      message: "User already exists",
    });
    }

    const saltPassword = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(value.password, saltPassword);
    const customer_id = uuidv4();

    await Users.create({
      customer_id: customer_id,
      first_name: value.first_name,
      last_name: value.last_name,
      email: value.email,
      phone: value.phone,
      saltPassword: saltPassword,
      hashPassword: hashPassword,
    });

    await wallets.create({
      wallet_id: uuidv4(),
      customer_id: customer_id,
      balance: 3000000,
    });

    const otp = generateRandomOtp();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes from now

    await Otps.create({
      otp_code: otp,
      customer_id: customer_id,
      expired_at: otpExpiry,
    });

    const UserPayload = {
      fullname: `${value.first_name} ${value.last_name}`,
      email: value.email,
      otp_code: otp,
    };

    await SendMailToUser(
      value.email,
      "Welcome to Our Service",
      UserPayload,
      "welcomeTemplate",
    );

    res.status(201).json({
      status: true,
      message: "Kindly check your email for a otp verification code",
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message || "Database query error",
    });
  }
};

const verifyUser = async (req, res) => {
  const { email, otp_code } = req.params;

  try {
    const user = await Users.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const validateOtp = await Otps.findOne({
      where: { customer_id: user.customer_id },
    });

    if (!validateOtp) {
      return res.status(404).json({
        status: false,
        message: "OTP not found",
      });
    }

    if (Date.now() > validateOtp.expired_at) {
      return res.status(400).json({
        status: false,
        message: "OTP has expired",
      });
    }

    if (validateOtp.otp_code !== otp_code) {
      return res.status(400).json({
        status: false,
        message: "Invalid OTP",
      });
    }

    await Otps.destroy({ where: { customer_id: user.customer_id } });

    res.status(200).json({
      status: true,
      message: "OTP verified, account created successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while verifying OTP",
      error: error.message,
    });
  }
};

const startForgetPassword = async (req, res) => {
  // Implementation for starting the forget password process
  const { email } = req.body;
  try {
    const user = await Users.findOne({ where: { email } });
    console.log("dddd", user)
    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }

    const otp = generateRandomOtp();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes from now

    await Otps.create({
      otp_code: otp,
      customer_id: user.customer_id,
      expired_at: otpExpiry,
    });

    const UserPayload = {
      fullname: `${user.first_name} ${user.last_name}`,
      email: user.email,
      otp_code: otp,
    };

    await SendMailToUser(
      user.email,
      "Reset Your Password",
      UserPayload,
      "ResetPasswordTemplate",
    );

    res.status(200).json({
      status: true,
      message: "Password reset OTP sent to your email",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while sending the reset password OTP",
      error: error.message,
    });
  }
};

const completeForgetPassword = async (req, res) => {
  // Implementation for completing the forget password process
  const { email, otp_code } = req.params;
  const { new_password } = req.body;
  try {
    const user = await Users.findOne({ where: { email } });
    console.log("uuuuu", user)
    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }
    const validateOtp = await Otps.findOne({
      where: { customer_id: user.customer_id },
    });
    if (!validateOtp) {
      return res.status(404).json({
        status: false,
        message: "OTP not found",
      });
    }
    if (Date.now() > validateOtp.expired_at) {
      await Otps.destroy({ where: { customer_id: user.customer_id } });
      return res.status(400).json({
        status: false,
        message: "OTP has expired",
      });
    }
    if (validateOtp.otp_code !== otp_code) {
      return res.status(400).json({
        status: false,
        message: "Invalid OTP",
      });
    }
    const saltPassword = bcrypt.genSaltSync(10);
    const hashPassword = bcrypt.hashSync(new_password, saltPassword);
    await Users.update(
      { saltPassword: saltPassword, hashPassword: hashPassword },
      { where: { customer_id: user.customer_id } },
    );
    await Otps.destroy({ where: { customer_id: user.customer_id } });
    res.status(200).json({
      status: true,
      message: "Password has been reset successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while resetting the password",
      error: error.message,
    });
  }
};

const resendOtp = async (req, res) => {
  // Implementation for resending OTP
  const { email } = req.params;
  try {
    const user = await Users.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({
        status: false,
        message: "User not found",
      });
    }
    const otp = generateRandomOtp();
    const otpExpiry = Date.now() + 5 * 60 * 1000; // 5 minutes from now

    await Otps.destroy({ where: { customer_id: user.customer_id } });

    await Otps.findOrCreate({
      where: { customer_id: user.customer_id },
      defaults: {
        otp_code: otp,
        expired_at: otpExpiry,
      },
    });

    const UserPayload = {
      fullname: `${user.first_name} ${user.last_name}`,
      email: user.email,
      otp_code: otp,
    };
    await SendMailToUser(
      user.email,
      "Resend OTP Verification",
      UserPayload,
      "ResendOtpTemplate",
    );
    res.status(200).json({
      status: true,
      message: "OTP has been resent to your email",
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while resending the OTP",
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  // Implementation for updating user details
  const customer_id = req.id;
  const { error, value } = updateUserSchema.validate(req.body);
  if (error) {
    return res.status(400).json({
      status: false,
      message: error.details[0].message,
    });
  }
  try {
    const userUpdate = await Users.update(
      value,
      { where: { customer_id } },
    );
    res.status(200).json({
      status: true,
      message: "User details updated successfully",
      data: userUpdate,
    });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "An error occurred while updating user details",
      error: error.message,
    });
  }
};

const loginUser = async (req, res) => {
  const { error, value } = loginSchema.validate(req.body);
  if (error) {
    res.status(400).json({
      status : false,
      message : error.details[0].message
    })
  }

  try {
    const ifUserExists = await Users.findAll({ where: { email: value.email } });
    console.log("seeeee", ifUserExists);
    if (ifUserExists.length === 0) {
      res.status(400).json({
        status:false,
        message : "user not found"
      })
    }

    const ifPasswordIsCorrect = bcrypt.compareSync(
      value.password,
      ifUserExists[0].hashPassword,
    );

    if (!ifPasswordIsCorrect) {
      res.status(400).json({
        status: false,
        message: "invalid login credentials !!!",
      });
    }

    const token = jwt.sign(
      {
        customer_id: ifUserExists[0].customer_id,
        email: ifUserExists[0].email,
      },
      process.env.SECRET_KEY,
      { expiresIn: "1h" },
    );

    res.setHeader("Authorization", token);

    return res.status(200).json({
      status: true,
      message: "login successful",
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message || "database query error",
    });
  }
};

module.exports = {
  createNewUser,
  loginUser,
  verifyUser,
  startForgetPassword,
  completeForgetPassword,
  resendOtp,
  updateUser,
};
