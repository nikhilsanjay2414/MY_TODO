const express = require('express')
const { getTodos,createTodo, getTodobyid, deleteTodo, updateTodo,toggleComplete, toggleImportant } = require('../controllers/todoController')
const protect = require('../middlewares/authMiddleware')
const router = express.Router()

router.use(protect)
router.get('/',getTodos)
router.post('/',createTodo)
router.get('/:id',getTodobyid)
router.put('/:id',updateTodo)
router.delete('/:id',deleteTodo)
router.patch('/:id/toggle',toggleComplete)
router.patch('/:id/toggle/imp',toggleImportant)



module.exports=router

