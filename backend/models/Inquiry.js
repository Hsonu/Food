const mongoose = require("mongoose");

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, default: "" },
  email: { type: String, required: true },
  phone: { type: String, default: "" },
  product: { type: String, default: "" },
  message: { type: String, required: true },
  isRead: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("Inquiry", inquirySchema);
