const mysql = require("mysql2/promise");
require("dotenv").config();

// Connects to the MySQL server WITHOUT selecting a database, then creates
// the target database if it doesn't already exist. Sequelize can create
// tables, but it can't create the database itself - this fills that gap
// so `npm run dev` works right after `CREATE DATABASE` would have been
// needed manually.
async function ensureDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``
  );
  await connection.end();
}

module.exports = ensureDatabase;
