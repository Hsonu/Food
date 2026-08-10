const express = require("express");
const { body, validationResult } = require("express-validator");
const Inquiry = require("../models/Inquiry");

const router = express.Router();

// POST /api/contact
router.post(
  "/",
  [
    body("name").trim().notEmpty().withMessage("Name is required."),
    body("email").isEmail().withMessage("Valid email is required."),
    body("message").trim().notEmpty().withMessage("Message is required."),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { name, company, email, phone, product, message } = req.body;

      const inquiry = new Inquiry({
        name,
        company: company || "",
        email,
        phone: phone || "",
        product: product || "",
        message,
      });

      await inquiry.save();

      res.status(201).json({
        success: true,
        message: "Inquiry submitted successfully.",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to submit inquiry.",
      });
    }
  }
);

module.exports = router;
