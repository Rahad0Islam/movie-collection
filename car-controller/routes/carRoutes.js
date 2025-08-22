const express = require('express');
const router = express.Router();
const { getCar, putCar } = require('../controllers/carController');

// GET /car/:id  and  PUT /car/:id
router.get('/car/:id', getCar);
router.put('/car/:id', putCar);

module.exports = router;
