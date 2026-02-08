const db = require("../models/db");
const { calculateAuthorEarnings } = require("../utils/calculations");

exports.getAllAuthors = (req, res) => {
  const result = db.authors.map(author => {
    const total = calculateAuthorEarnings(author.id, db.books, db.sales);
    const withdrawn = db.withdrawals
      .filter(w => w.author_id === author.id)
      .reduce((sum, w) => sum + w.amount, 0);

    return {
      id: author.id,
      name: author.name,
      total_earnings: total,
      current_balance: total - withdrawn
    };
  });

  res.json(result);
};

exports.getAuthorById = (req, res) => {
  const author = db.authors.find(a => a.id === Number(req.params.id));
  if (!author) return res.status(404).json({ error: "Author not found" });

  const books = db.books
    .filter(b => b.author_id === author.id)
    .map(book => {
      const sold = db.sales
        .filter(s => s.book_id === book.id)
        .reduce((sum, s) => sum + s.quantity, 0);

      return {
        id: book.id,
        title: book.title,
        royalty_per_sale: book.royalty,
        total_sold: sold,
        total_royalty: sold * book.royalty
      };
    });

  const total = calculateAuthorEarnings(author.id, db.books, db.sales);
  const withdrawn = db.withdrawals
    .filter(w => w.author_id === author.id)
    .reduce((sum, w) => sum + w.amount, 0);

  res.json({
    id: author.id,
    name: author.name,
    email: author.email,
    total_books: books.length,
    total_earnings: total,
    current_balance: total - withdrawn,
    books
  });
};

exports.getAuthorSales = (req, res) => {
  const author = db.authors.find(a => a.id === Number(req.params.id));
  if (!author) return res.status(404).json({ error: "Author not found" });

  const sales = [];

  db.books
    .filter(b => b.author_id === author.id)
    .forEach(book => {
      db.sales
        .filter(s => s.book_id === book.id)
        .forEach(sale => {
          sales.push({
            book_title: book.title,
            quantity: sale.quantity,
            royalty_earned: sale.quantity * book.royalty,
            sale_date: sale.date
          });
        });
    });

  sales.sort((a, b) => new Date(b.sale_date) - new Date(a.sale_date));
  res.json(sales);
};
