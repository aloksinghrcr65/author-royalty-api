function calculateAuthorEarnings(authorId, books, sales) {
  let total = 0;

  books
    .filter(b => b.author_id === authorId)
    .forEach(book => {
      const sold = sales
        .filter(s => s.book_id === book.id)
        .reduce((sum, s) => sum + s.quantity, 0);

      total += sold * book.royalty;
    });

  return total;
}

module.exports = { calculateAuthorEarnings };
