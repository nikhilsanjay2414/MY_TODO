const mongoose = require('mongoose')

const UserSchema=new mongoose.Schema({
  username:{
    type:String,
    required:true,
    validate: {
      validator: function (v) {
        return v.trim().length > 0;
      },
      message: 'Username cannot be empty'
    },
    unique:true,
    trim:true 
  },
  email:{
    type:String,
    required:true,
    validate: {
      validator: function (v) {
        return v.trim().length > 0;
      },
      message: 'Email cannot be empty'
    },
    unique:true
  },
  password:{
    type:String,
    required:true,
    validate: {
      validator: function (v) {
        return v.trim().length > 0;
      },
      message: 'password cannot be empty'
    }
  },
  gender:{
    type:['Male','Female'],
    required:true,
 
  },
  DOB:{
    type:Date,
    required:true
  },
  age:{
    type:Number,
    required:true
  },
  verified:{
    type:Boolean,
    default:false,
    required:true
  },
  verificationNumber:{
    type:Number,
    required:true
  },
  labels:[{type:mongoose.Schema.Types.ObjectId,ref:'Label'}],
  lists:[{type:mongoose.Schema.Types.ObjectId,ref:'List'}],
  todos:[{type:mongoose.Schema.Types.ObjectId,ref:'Todo'}]

},{timestamps:true})

module.exports=mongoose.model('User',UserSchema)