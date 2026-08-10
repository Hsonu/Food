const express = require("express");
const Inquiry = require("../models/Inquiry");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/inquiries — Admin only
router.get("/", auth, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, data: inquiries });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to fetch inquiries." });
  }
});

// PUT /api/inquiries/:id/read — Mark as read
router.put("/:id/read", auth, async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    if (!inquiry) {
      return res.status(404).json({ success: false, error: "Inquiry not found." });
    }
    res.json({ success: true, data: inquiry });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to update inquiry." });
  }
});

// DELETE /api/inquiries/:id — Admin only
router.delete("/:id", auth, async (req, res) => {
  try {
    await Inquiry.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Inquiry deleted." });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to delete inquiry." });
  }
});

module.exports = router;
