import Store from "../model/userschema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import nodemailer from "nodemailer";
import Companydata, { Companyname } from '../config/companydata.js'
import { Profileimage } from "../config/companydata.js";

// ----------------------------
// ✅ Register
// ----------------------------
export const Register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all fields." });
    }

    const userExist = await Store.findOne({ email });
    if (userExist) {
      return res
        .json({ success: false, message: "User already registered." });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const user = new Store({
      name,
      email,
      password: hashedPassword,
    });

    await user.save();
     res.json({ success: true, message: "Signup is successfully" }); 
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Welcome to our website!",
      text: `Hello ${email},\n\nThanks for registering with us.`,
    };

    await transporter.sendMail(mailOptions);
   return res
      .json({ success: true});
  } catch (error) {
    console.error("Register Error:", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// ----------------------------
// ✅ Login
// ----------------------------
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Please fill all fields." });
    }

    const user = await Store.findOne({ email });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "plz signup than Login" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Incorrect password." });
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(200)
      .json({ success: true, message: "Login successful." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal error." });
  }
};

// ----------------------------
// ✅ Logout
// ----------------------------
export const Logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
    });

    return res
      .status(200)
      .json({ success: true, message: "Logout successful." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Logout failed." });
  }
};

// ----------------------------
// ✅ Send Verification OTP
// ----------------------------
export const Sendveriftyotp = async (req, res) => {
  try {
    const { userId } = req.body;
    console.log(userId);

    const user = await Store.findById(userId);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }

    if (user.isAuthenticated) {
      return res
        .status(400)
        .json({ success: false, message: "Account already verified." });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.verifyopt = otp;
    user.verifyExpireotp = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Verify your account",
      text: `Your OTP for email verification is: ${otp}`,
    };

    await transporter.sendMail(mailOptions);

    return res
      .status(200)
      .json({ success: true, message: "OTP sent successfully." });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal error." });
  }
};

// ----------------------------
// ✅ Verify Email
// ----------------------------
export const verifyEmail = async (req, res) => {
  try {
    const { userId, otp } = req.body;
    if (!userId || !otp) {
      return res
        .status(400)
        .json({ success: false, message: "Missing fields." });
    }

    const user = await Store.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    if (!user.verifyopt || user.verifyopt !== otp) {
      return res.status(400).json({ message: "Invalid OTP." });
    }

    if (user.verifyExpireotp < Date.now()) {
      return res.status(400).json({ message: "OTP has expired." });
    }

    user.isAuthenticated = true;
    user.verifyopt = "";
    user.verifyExpireotp = 0;
    await user.save();

    return res
      .status(200)
      .json({ success: true, message: "Email verified successfully." });
  } catch (error) {
    return res.status(500).json({ message: "Internal error." });
  }
};

// ----------------------------
// ✅ Send Reset OTP
// ----------------------------
export const Sendresetotp = async (req, res) => {
  try {
    const { email } = req.body;
    console.log(email);
    const user = await Store.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found." });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    user.resetotp = otp;
    user.resetExpireotp = Date.now() + 24 * 60 * 60 * 1000;
    await user.save();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Reset your password",
      text: `Your password reset OTP is: ${otp}`,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ message: "Reset OTP is Successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal error." });
  }
};

// ----------------------------
// ✅ Reset Password
// ----------------------------
export const Resetpassword = async (req, res) => {
  try {
    const { newpassword, email, resetotp } = req.body;

    if (!newpassword || !email || !resetotp) {
      return res.status(400).json({ message: "All fields are required." });
    }

    const user = await Store.findOne({ email });
    if (!user) {
      return;
    }
    if (user.resetotp == "" || user.resetotp != "") {
      res.status(404).json({ message: "Invalid otp" });
    }
    if (user.resetExpireotp < Date.now()) {
      res.status(404).json({ message: "Otp is Expired" });
    }
    const hashedPassword = await bcrypt.hashSync(newpassword, 10);
    user.password = hashedPassword;
    user.resetotp = "";
    (user.resetExpireotp = 0), await user.save();
    res
      .status(202)
      .json({ success: true, message: "Resetpassword is Successfully" });
  } catch (error) {
    res.status(500).json({ message: "Internal error" });
  }
};

// find the data company name and company complete informations
export const getcompany = async(req,res)=>{
  try{
const datacompany = await Companydata.find();
console.log(datacompany)
   return res.json(datacompany)
  }catch(error){
    res.json({message:"Internal error"})
  }
}

// find the job for fulltime
export const fulltime=async(req,res)=>{
  try{
    const data = await Companydata.find({type:"Full-Time"})
     return await res.json(data);
  }catch(error){
    res.status(500).json({message:"Internal Erroro"})
  }
}

// Profile image send the  backend 
export const Profilesend = async(req,res)=>{
  try{
    await Profileimage(req.body).save();
    res.status(202).json({message:"Profile change successfuly"})
  }catch(error){
    res.status(500).json({message:"Internal error"})
  }
}

// find the profile photo
export const Findprofile = async(req,res)=>{
 try{
  const data = await Profileimage.find()
  return res.json(data)
 }catch(error){
  res.status(502).json({
    message:"Internal error"
  })
 }
}

//last four div find the data company name
export const getcompanyname = async(req,res)=>{
  try{
  const companyname = await Companyname.find();
  res.json(companyname)
  }catch(error){
    res.status(500).json({message:"Internal Error"})
  }
}