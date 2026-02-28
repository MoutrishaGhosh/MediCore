const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const mysql = require('mysql2');

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

router.post('/signup', async (req, res) => {
  const { user_name, user_email, user_password, confirm_password ,name } = req.body;

  // Check if username is unique
  const usernameQuery = 'SELECT * FROM user WHERE user_name = ?';
  db.query(usernameQuery, [user_name], async (err, results) => {
    if (results.length > 0) {
      return res.status(400).send('Username already exists. Please choose a different one.');
    }

    // Validate password match
    if (user_password !== confirm_password) {
      return res.status(400).send('Passwords do not match. Please confirm your password.');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(user_password, 10);

    // Dynamically generate user_id based on username and timestamp
    const user_id = `USR-${user_name.toLowerCase().replace(/ /g, '-')}-${Date.now()}`;

    // Insert new user into the database
    const insertUserQuery = 'INSERT INTO user (user_id, user_name, user_email, user_password, name) VALUES (?, ?, ?, ?)';
    db.query(insertUserQuery, [user_id, user_name, user_email, hashedPassword, name], (err) => {
      if (err) {
        return res.status(500).send('Error registering user');
      }
      res.redirect('/login');
    });
  });
});

module.exports = router;
