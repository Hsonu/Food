const express = require("express");
const { body, validationResult } = require("express-validator");
const Newsletter = require("../models/Newsletter");

const router = express.Router();

// POST /api/newsletter
router.post(
  "/",
  [body("email").isEmail().withMessage("Valid email is required.")],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { email } = req.body;

      // Check if already subscribed
      const existing = await Newsletter.findOne({ email });
      if (existing) {
        return res.json({
          success: true,
          message: "Already subscribed.",
        });
      }

      const subscriber = new Newsletter({ email });
      await subscriber.save();

      res.status(201).json({
        success: true,
        message: "Subscribed successfully.",
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to subscribe.",
      });
    }
  }
);

module.exports = router;
