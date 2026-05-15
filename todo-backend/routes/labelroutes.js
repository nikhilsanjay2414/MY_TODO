const express = require("express")
const router = express.Router()
const protect = require('../middlewares/authMiddleware')
const {checkLabelNameAvailability,createLabel,getLabelbyValue,getLabelbyId,updateLabel,deleteLabel,getLabels,getColors} =require('../controllers/labelController')

router.use(protect)
router.get('/colors',getColors)
router.get('/',getLabels);
router.get('/byvalue/:value',getLabelbyValue)
router.get('/:id',getLabelbyId)
router.post('/',createLabel)
router.get('/availability',checkLabelNameAvailability) //availability?name="..."
router.put('/:id',updateLabel)
router.delete('/:id',deleteLabel)
module.exports = router