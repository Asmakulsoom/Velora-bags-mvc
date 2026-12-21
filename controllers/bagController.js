const Bag = require("../models/bagModel");

// GET /api/bags (Read all bags from MongoDB)
async function getBags(req, res) {
  try {
    const minPrice = Number(req.query.minPrice) || 0;
    const bags = await Bag.find({ price: { $gte: minPrice } }).sort({ createdAt: -1 });
    res.json(bags);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

// GET /api/bags/:id
async function getBag(req, res) {
  try {
    const bag = await Bag.findById(req.params.id);
    if (!bag) return res.status(404).json({ message: "Bag not found" });
    res.json(bag);
  } catch (err) {
    res.status(400).json({ message: "Invalid Bag ID" });
  }
}

// POST /api/bags (Create new bag in MongoDB)
async function createBag(req, res) {
  try {
    const { name, description, price, image } = req.body || {};
    if (!name) return res.status(400).json({ message: "Bag name is required" });
    const bag = await Bag.create({
      name,
      description: description || "",
      price: Number(price) || 0,
      image: image || undefined,
    });
    res.status(201).json(bag);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// PUT /api/bags/:id
async function replaceBag(req, res) {
  try {
    const { name, price, image } = req.body || {};
    if (!name) return res.status(400).json({ message: "Bag name is required" });
    const updated = await Bag.findByIdAndUpdate(
      req.params.id,
      { name, price: Number(price) || 0, image },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Bag not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// PATCH /api/bags/:id (Update price or title)
async function updateBag(req, res) {
  try {
    const updated = await Bag.findByIdAndUpdate(req.params.id, req.body || {}, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Bag not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

// DELETE /api/bags/:id (Delete bag from MongoDB)
async function deleteBag(req, res) {
  try {
    const deleted = await Bag.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Bag not found" });
    res.json({ message: "Bag deleted successfully" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
}

module.exports = {
  getBags,
  getBag,
  createBag,
  replaceBag,
  updateBag,
  deleteBag,
};
