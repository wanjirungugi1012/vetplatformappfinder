const sql = require("mssql");
const db = require("../db");

module.exports = {
  // GET REVIEWS FOR A VET
  getReviews: async (req, res) => {
    try {
      let pool = await sql.connect(db);
      const vetId = req.params.vetId;

      const reviews = await pool
        .request()
        .input("vetId", sql.Int, vetId)
        .query(
          "SELECT * FROM reviews WHERE vet_id=@vetId ORDER BY created_at DESC"
        );

      res.json(reviews.recordset);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ADD REVIEW
  addReview: async (req, res) => {
    const vetId = req.params.vetId;
    const { rating, comment, reviewer_name } = req.body;

    try {
      let pool = await sql.connect(db);

      await pool
        .request()
        .input("vetId", sql.Int, vetId)
        .input("rating", sql.Int, rating)
        .input("comment", sql.VarChar, comment)
        .input("reviewer", sql.VarChar, reviewer_name)
        .query(`
          INSERT INTO reviews (vet_id, rating, comment, reviewer_name)
          VALUES (@vetId, @rating, @comment, @reviewer)
        `);

      res.json({ message: "Review added" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
