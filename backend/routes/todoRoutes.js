//get and post stuff go here
const express = require('express');
const { getData, updateList, moveItem, deleteItem} = require('../controllers/todoControllers');
const router = express.Router();

router.post('/api/data', getData);

router.post('/api/updateList', updateList);

router.post('/api/movetodone', moveItem);

router.post('/api/deletetask', deleteItem);

module.exports = router;