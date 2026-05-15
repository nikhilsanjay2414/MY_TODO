const express = require('express')
const { signup, login, verifyEmailPasskey, getUser } = require('../controllers/authController')
const protect = require('../middlewares/authMiddleware')
const router=express.Router()


router.post('/signup',signup)
router.post('/verifyemail',verifyEmailPasskey)
router.post('/login',login)
router.use(protect)
router.get('/user',getUser)
module.exports=router
