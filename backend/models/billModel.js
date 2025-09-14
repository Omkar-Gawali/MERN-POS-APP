import mongoose from "mongoose";

const billSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Types.ObjectId,
      required: true,
    },
    cartItems: {
      type: Array,
      required: true,
    },
    customerName: {
      type: String,
      required: [true, "Customer Name Is Required"],
    },
    customerNumber: {
      type: String,
      required: [true, "Customer Numebr Is Required"],
    },
    paymentMode: {
      type: String,
      required: [true, "Payment Mode Is Required"],
    },
    totalAmount: {
      type: Number,
      required: [true, "Total Amount Is Required"],
    },
    tax: {
      type: Number,
      required: [true, "Tax Amount Is Required"],
    },
    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const Bill = mongoose.model("bill", billSchema);

export default Bill;
