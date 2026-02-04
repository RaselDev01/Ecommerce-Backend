const express = require("express");
const emailValidation = require("../helpers/emailValidation");
const userSchema = require("../model/userSchema");
const router = express.Router();

function signUpController(req, res) {
  const { firstName, lastName, email, password } = req.body;
  if (!firstName) {
    return res.json({ message: "First Name is required" });
  }
  if (!lastName) {
    return res.json({ message: "Last Name is required" });
  }
  if (!email) {
    return res.json({ message: "Email is required" });
  }
  if (!password) {
    return res.json({ message: "Password is required" });
  }
  if (!emailValidation (email)) {
    return res.json({ message: "Email is not valid" });
  }
  const user = new UserList({
    firstName,
    lastName,
    email,
    password,
    otp: generateOTP(),
    isVerified: false,
  });
  user.save();
}

module.exports = signUpController;
