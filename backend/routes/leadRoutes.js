const express = require('express');

const router = express.Router();

const pool = require('../db');


// ADD LEAD
router.post('/', async (req, res) => {

  try {

    const { name, email, phone } = req.body;

    if (!name || !email || !phone) {

      return res.status(400).json({
        message: 'All fields required'
      });

    }

    const result = await pool.query(
      'INSERT INTO leads (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
      [name, email, phone]
    );

    res.status(201).json(result.rows[0]);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});
  


// GET LEADS
router.get('/', async (req, res) => {

  try {

    const result = await pool.query(
      'SELECT * FROM leads ORDER BY id DESC'
    );

    res.json(result.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});


// UPDATE STATUS
router.put('/:id', async (req, res) => {

  try {

    const { id } = req.params;

    const { status } = req.body;

    const result = await pool.query(
      'UPDATE leads SET status=$1 WHERE id=$2 RETURNING *',
      [status, id]
    );

    res.json(result.rows[0]);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});


// DELETE LEAD
router.delete('/:id', async (req, res) => {

  try {

    const { id } = req.params;

    await pool.query(
      'DELETE FROM leads WHERE id=$1',
      [id]
    );

    res.json({
      message: 'Lead Deleted'
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});

module.exports = router;