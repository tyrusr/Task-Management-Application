const express = require('express');
const validateTask = require('../utils/validateTask')
const { getData, updateList, moveItem, deleteItem} = require('../controllers/todoControllers');
const router = express.Router();

router.post('/data', getData);

router.post('/updateList', validateTask, updateList);

router.post('/movetodone', moveItem);

router.post('/deletetask', deleteItem);

module.exports = router;