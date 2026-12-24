require('dotenv').config();
const { Pool } = require('pg');
const pool = new Pool({ connectionString: process.env.DATABASE_URL }); // Neon: primary store
module.exports = { pool, q: async (sql, args) => (await pool.query(sql, args)).rows };
