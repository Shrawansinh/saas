const express = require('express');
const router = express.Router();
const { getTasks, createTask, updateTask, deleteTask, recalculatePriorities } = require('../controllers/taskController');
const auth = require('../middlewares/auth');

router.use(auth); // All task routes require authentication

router.get('/', getTasks);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/recalculate-priorities', recalculatePriorities);

module.exports = router;