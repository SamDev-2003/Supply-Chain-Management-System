const mysql = require('mysql2');
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'SCMS'
});
db.connect(err => {
  if (err) console.error('DB error:', err.message);
  else console.log('MySQL connected to SCMS');
});
module.exports = db;
