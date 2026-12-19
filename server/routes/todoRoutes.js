const express = require('express');
const validateTask = require('../utils/validateTask')
const { getData, updateList, moveItem, deleteItem } = require('../controllers/todoControllers');
const router = express.Router();
//const csrf = require('csurf');

//const csrfProtection = csrf({ cookie: true });


router.get('/data', getData);

router.post('/updateList', validateTask, updateList);

router.patch('/movetodone', moveItem);

router.delete('/deletetask', deleteItem);


module.exports = router;