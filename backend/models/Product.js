const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameAr: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  descriptionAr: { type: String, required: true },
  shortDesc: { type: String },
  shortDescAr: { type: String },
  image: { type: String, default: "" },
  category: { type: String, default: "vegetables" },
  overview: { type: String },
  overviewAr: { type: String },
  growingProcess: { type: String },
  growingProcessAr: { type: String },
  quality: { type: String },
  qualityAr: { type: String },
  freshness: { type: String },
  freshnessAr: { type: String },
  availability: { type: String },
  availabilityAr: { type: String },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
