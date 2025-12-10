const sql = require("mssql");
const db = require("../db");
const jwt = require("jsonwebtoken");

module.exports = {
  // ADMIN LOGIN
  login: async (req, res) => {
    const { email, password } = req.body;

    try {
      let pool = await sql.connect(db);

      const result = await pool
        .request()
        .input("email", sql.VarChar, email)
        .input("password", sql.VarChar, password)
        .query(
          "SELECT * FROM admins WHERE email=@email AND password=@password"
        );

      if (result.recordset.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const admin = result.recordset[0];

      const token = jwt.sign(
        { adminId: admin.id, role: "admin" },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({ token, admin });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // APPROVE VET
  verifyVet: async (req, res) => {
    const vetId = req.params.vetId;

    try {
      let pool = await sql.connect(db);

      await pool
        .request()
        .input("id", sql.Int, vetId)
        .query(`
          UPDATE vets 
          SET verification_status='verified',
              verification_notes=''
          WHERE user_id=@id
        `);

      res.json({ message: "Vet verified successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // REJECT VET
  rejectVet: async (req, res) => {
    const vetId = req.params.vetId;
    const { notes } = req.body;

    try {
      let pool = await sql.connect(db);

      await pool
        .request()
        .input("id", sql.Int, vetId)
        .input("notes", sql.VarChar, notes)
        .query(`
          UPDATE vets 
          SET verification_status='rejected',
              verification_notes=@notes
          WHERE user_id=@id
        `);

      res.json({ message: "Vet rejected successfully" });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};
