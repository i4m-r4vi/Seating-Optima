const express = require('express');
const router = express.Router();
const allocationController = require('../controllers/allocationController');

router.post('/generate', allocationController.generateAllocation);
router.get('/search/:rollNumber', allocationController.searchByRollNumber);
router.get('/', allocationController.getAllAllocations);
router.get('/:id', allocationController.getAllocationById);

module.exports = router;
