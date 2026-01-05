const express = require('express');
const tasks = require('../models/Task.js')
const {getTasks, createTasks,updateTask,deleteTask} = require('../controllers/taskControllers.js')
const router = express.Router();
router.get('/',getTasks);
router.post('/',createTasks);
router.put('/:id',updateTask);
router.delete('/:id',deleteTask);

module.exports = router