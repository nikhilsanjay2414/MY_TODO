const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const nodemailer = require("nodemailer");

// Create a transporter
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "nikhildadi2414@gmail.com", // Replace with your email
    pass: process.env.EMAIL_PASSKEY, // Use app-specific password if 2FA is on
  },
});

const sendMail = (email, subject, text) => {
  const mailOptions = {
    from: "nikhildadi2414@gmail.com",
    to: email,
    subject: subject,
    html: text,
  };

  // Send the email
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return { sent: false, response: error };
    }
    return { sent: true, response: info.response };
  });
};
function calculateAge(dateOfBirth) {
    const today = new Date();
    const birthDate = new Date(dateOfBirth); // Expects 'YYYY-MM-DD' or similar parseable format

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDifference = today.getMonth() - birthDate.getMonth();

    if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}
const signup = async (req, res, next) => {
  try {
    const { username, email, password ,gender,DOB} = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      if(!existing.verified)
        return res.status(400).json({message:'Verify Email'})
      return res.status(400).json({ message: "User already exists" });
    }
    age=
    verificationNumber=parseInt(Math.floor(Math.random()*100000))
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
      gender,
      DOB:new Date(DOB),
      age:calculateAge(DOB),
      verified:false,
      verificationNumber
    });
    sendMail(email,"hello from Todo App",`<h3>your email verification code is ${verificationNumber} </h3> <a href="${process.env.CLIENTURL}/verifyemail?email=${email}">Click to verify</a>`)
    res.status(201).json({ message: "User created ,Verify code sent to email " });
  } catch (error) {
    console.log(error)
    // error.message="Signup failed!"
    next(error);
  }
};

const verifyEmailPasskey=async (req,res,next)=>{
    try{
      console.log("hello")
        const {email,verificationNumber}=req.body;
        const user=await User.findOne({email});
        if(!user)
            return res.status(404).json({message:'user with email not registered'})
        if(user.verified)
          return res.status(400).json({message:'user already verified'})
        if(user.verificationNumber !==verificationNumber)
          return res.status(400).json({message:'verificationNumber incorrect...'})
        
        
        const updatedUser=await User.findByIdAndUpdate(user.id,{verified:true},{new:true})
        return res.status(200).json({message:'user creation and email verification successful',user:updatedUser})
    

    }catch(err){
        next(err)
    }

}

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "invalid credentials" });
    }
    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.json({ token });
  } catch (error) {
    next(error);
  }
};
const getUser= async(req,res,next)=>{

    const user=await User.findById(req.user._id).populate([
      {path:'labels'},
      {path:'lists'}
    ])
  if(!user){
    return res.status(401).json('unauthorized or incorrect id')

  }
  return res.status(200).json(user);
}

module.exports = { signup, login,verifyEmailPasskey,getUser };
