const Review = require("../models/reviewModel");

// GET /api/reviews (Read all reviews)
async function getReviews(req, res) {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// GET /api/reviews/:id (Read single review)
async function getReview(req, res) {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    res.json(review);
  } catch (err) {
    res.status(400).json({ message: "Invalid Review ID" });
  }
}

// POST /api/reviews (Create new review)
async function createReview(req, res) {
  try {
    const { name, email, rating, comment, image } = req.body || {};
    if (!name || !comment) {
      return res.status(400).json({ message: "Name and comment are required" });
    }
    const review = await Review.create({
      name,
      email: email || "customer@velora.pk",
      rating: Number(rating) || 5,
      comment,
      image: image || undefined,
    });
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// PUT /api/reviews/:id (Replace whole review)
async function replaceReview(req, res) {
  try {
    const { name, email, rating, comment, image } = req.body || {};
    if (!name || !comment) {
      return res.status(400).json({ message: "Name and comment are required" });
    }
    const updated = await Review.findByIdAndUpdate(
      req.params.id,
      { name, email, rating: Number(rating) || 5, comment, image },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Review not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// PATCH /api/reviews/:id (Update specific fields like comment or rating)
async function updateReview(req, res) {
  try {
    const updated = await Review.findByIdAndUpdate(req.params.id, req.body || {}, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Review not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// DELETE /api/reviews/:id (Delete review)
async function deleteReview(req, res) {
  try {
    const deleted = await Review.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Review not found" });
    res.json({ message: "Review deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

module.exports = {
  getReviews,
  getReview,
  createReview,
  replaceReview,
  updateReview,
  deleteReview,
};
