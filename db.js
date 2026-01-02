const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "1", //
  database: "perpustakaan"
});

db.connect((err) => {
  if (err) {
    console.log("❌ Gagal konek database:", err);
  } else {
    console.log("✅ Berhasil konek ke MariaDB!");
  }
});

module.exports = db;
