import Bill from "../models/billModel.js";
//GENERATE BILL || ADMIN
export const generateBillController = async (req, res) => {
  try {
    const {
      userId,
      cartItems,
      customerName,
      customerNumber,
      paymentMode,
      totalAmount,
      tax,
    } = req.body;
    const bill = await Bill.create({
      userId,
      cartItems,
      customerName,
      customerNumber,
      paymentMode,
      totalAmount,
      tax,
    });
    res.status(201).send({
      success: true,
      message: "Bill Generated Successfully",
      bill,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in Generating Bill",
      error: error.message,
    });
  }
};

export const getSingleUserBillController = async (req, res) => {
  try {
    const userBill = await Bill.find({ userId: req.params.userId });
    res.status(200).send({
      success: true,
      message: "Successfully Fetched User Bill",
      userBill,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: true,
      message: "Failed to Fetch Bill",
      error: error.message,
    });
  }
};

export const getSingleBillController = async (req, res) => {
  try {
    const { orderId } = req.params;
    const bill = await Bill.findById({ _id: orderId });
    res.status(200).send({
      success: true,
      message: "Successfully Fetched Single Bill",
      bill,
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
