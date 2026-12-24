import  { Router } from "express";
import validateTask from '../utils/validateTask.js';
import { getData, updateList, moveItem, deleteItem } from '../controllers/todoControllers.js' 
const router = Router();

router.get('/data', getData);

router.post('/updateList', validateTask, updateList);

router.patch('/movetodone', moveItem);

router.delete('/deletetask', deleteItem);


export default router;