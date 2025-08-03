const express = require('express');
const router = express.Router();
const Applicant = require('../models/Applicant');

router.post('/register', async (req, res) => {
  try {
    const newApplicant = new Applicant(req.body);
    await newApplicant.save();
    res.status(201).send("Registered successfully");
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/applicants', async (req, res) => {
  try {
    const applicants = await Applicant.find();
    res.json(applicants);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
