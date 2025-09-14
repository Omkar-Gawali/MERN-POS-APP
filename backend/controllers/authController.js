import Bill from "../models/billModel.js";
import User from "../models/userModel.js";
import { comparePassword, hashPassword } from "../utils/authUtils.js";
import JWT from "jsonwebtoken";
export const registerController = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;
    // Check for Existing User
    let user = await User.findOne({ email });
    if (user) {
      return res
        .status(501)
        .send({ success: false, message: "User Already Registered" });
    }
    //Hash Password
    const hashedPassword = await hashPassword(password);
    user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });
    res
      .status(200)
      .send({ success: true, message: "User Registered Successfully", user });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "User Registration Failed",
      error: error.messages,
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Check for Existing User
    let user = await User.findOne({ email });
    if (!user) {
      return res
        .status(501)
        .send({ success: false, message: "User Not Found" });
    }
    //Comapre Password
    const compare = await comparePassword(password, user.password);

    if (!compare) {
      return res
        .status(501)
        .send({ success: false, message: "Incorrect Username or Password" });
    }
    //Generate Token
    const token = JWT.sign({ _id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });
    res.status(200).send({
      success: true,
      message: "User LoggedIn Successfully",
      user,
      token,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "User Registration Failed",
      error: error.messages,
    });
  }
};

//ADMIN Get All Users Bills
export const getAllUserBills = async (req, res) => {
  try {
    const bills = await Bill.find({});
    res.status(200).send({
      success: true,
      message: "Successfully Fetched All Records",
      bills,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed To Fetch All Bills",
      error: error.messages,
    });
  }
};

//Get USER
export const getSingleUserDataController = async (req, res) => {
  try {
    const user = await User.findById({ _id: req.params.userId });
    res.status(200).send({
      success: true,
      message: "Successfully Fetched User Data",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Failed To Get User Deta",
      error: error.messages,
    });
  }
};
