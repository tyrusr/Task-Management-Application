const express = require('express');
const validateTask = require('../utils/validateTask')
const { getData, updateList, moveItem, deleteItem } = require('../controllers/todoControllers');
const router = express.Router();
const csrf = require('csurf');

const csrfProtection = csrf({ cookie: true });


router.post('/data', csrfProtection, getData);

router.post('/updateList', csrfProtection, validateTask, updateList);

router.post('/movetodone', csrfProtection, moveItem);

router.post('/deletetask', csrfProtection, deleteItem);


module.exports = router;