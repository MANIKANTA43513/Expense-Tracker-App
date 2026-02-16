const express = require("express");
const Transaction = require("../models/Transaction");
const auth = require("../middleware/auth");

const router = express.Router();

/*
---------------------------------------
GET ALL TRANSACTIONS
---------------------------------------
Supports:
- search
- category filter
- pagination
---------------------------------------
*/

router.get("/", auth, async (req, res) => {
  try {
    const { search, category, page = 1, limit = 10 } = req.query;

    const query = { userId: req.user.id };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    const transactions = await Transaction.find(query)
      .sort({ date: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Transaction.countDocuments(query);

    res.json({
      transactions,
      total,
    });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

/*
---------------------------------------
ADD NEW TRANSACTION
---------------------------------------
*/

router.post("/", auth, async (req, res) => {
  try {
    const { title, amount, category } = req.body;

    // Validation
    if (!title || !amount || amount <= 0 || !category) {
      return res.status(400).json({ msg: "Invalid input data" });
    }

    const transaction = await Transaction.create({
      title,
      amount,
      category,
      userId: req.user.id,
    });

    res.json(transaction);
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

/*
---------------------------------------
DELETE TRANSACTION
---------------------------------------
*/

router.delete("/:id", auth, async (req, res) => {
  try {
    await Transaction.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
