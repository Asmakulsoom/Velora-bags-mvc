const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    rating: { type: Number, default: 5, min: 1, max: 5 },
    comment: { type: String, required: true },
    image: {
      type: String,
      default: "https://unsplash.com",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
