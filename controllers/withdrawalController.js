const db = require("../models/db");
const { calculateAuthorEarnings } = require("../utils/calculations");

exports.createWithdrawal = (req, res) => {
  const { author_id, amount } = req.body;

  const author = db.authors.find(a => a.id === author_id);
  if (!author) return res.status(404).json({ error: "Author not found" });

  if (amount < 500) {
    return res.status(400).json({ error: "Minimum withdrawal amount is ₹500" });
  }

  const total = calculateAuthorEarnings(author_id, db.books, db.sales);
  const withdrawn = db.withdrawals
    .filter(w => w.author_id === author_id)
    .reduce((sum, w) => sum + w.amount, 0);

  const balance = total - withdrawn;

  if (amount > balance) {
    return res.status(400).json({ error: "Insufficient balance" });
  }

  const withdrawal = {
    id: db.withdrawals.length + 1,
    author_id,
    amount,
    status: "pending",
    created_at: new Date().toISOString()
  };

  db.withdrawals.push(withdrawal);

  res.status(201).json({
    ...withdrawal,
    new_balance: balance - amount
  });
};

exports.getAuthorWithdrawals = (req, res) => {
  const author = db.authors.find(a => a.id === Number(req.params.id));
  if (!author) return res.status(404).json({ error: "Author not found" });

  const result = db.withdrawals
    .filter(w => w.author_id === author.id)
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  res.json(result);
};
