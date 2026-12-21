const mongoose = require("mongoose");

const bagSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    image: {
      type: String,
      default: "https://unsplash.com",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Bag", bagSchema);
