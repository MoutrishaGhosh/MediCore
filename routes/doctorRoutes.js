const express = require('express');
const router = express.Router();
const db = require('../config/db');

// Route to get doctors with ratings above 80
router.get('/top-rated-doctors', (req, res) => {
  const query = 'SELECT * FROM doctors WHERE rating > 80';

  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).send('Database error');
    }
    res.render('carousel', { doctors: results });
  });
});

module.exports = router;
