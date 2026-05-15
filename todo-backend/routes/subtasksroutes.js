const express = require('express')
const {addSubtask,getSubtaskbyId,getAllSubtasksbyTodo,deleteSubtask,toggleCompleteSubtask, changeTaskName}=require('../controllers/SubTaskController')
const protect = require('../middlewares/authMiddleware')
const router = express.Router()

router.use(protect)
router.post('/',addSubtask)
router.put('/:id',changeTaskName)
router.get('/:id',getSubtaskbyId)
router.get('/all/:todoid',getAllSubtasksbyTodo)
router.patch('/:id/toggle',toggleCompleteSubtask)
router.delete('/:id',deleteSubtask)



module.exports=router