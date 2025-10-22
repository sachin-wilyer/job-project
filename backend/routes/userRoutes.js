import express from "express";
import {Findprofile, fulltime, getcompany, getcompanyname, Login, Logout, Profilesend, Register,
     Resetpassword, Sendresetotp,
      Sendveriftyotp, verifyEmail}
 from "../controllers/userController.js"; // assuming you used export default
import { Authuser } from "../middleware/userAuth.js";
import { loginvalidations, signupvalidations } from "../middleware/validations.js";
// call router in Express
const router = express.Router();
router.post("/register",signupvalidations,Register);
router.post('/login',loginvalidations,Login)
router.post('/logout',Logout)
router.post("/verifyotp",Authuser, Sendveriftyotp);
router.post("/verifyemail", Authuser, verifyEmail);
router.post("/resetotp", Sendresetotp);
router.post("/resetpassword",Resetpassword);
//  this file different work 

router.get('/companydata',getcompany) // already create data in mongodb than i did get data
router.get('/fulltime',fulltime);// job time fulltime 
router.post('/profileimage',Profilesend)  // profile pictures
router.get('/profilefind',Findprofile)   // find profile pictures and show data in the Browser
router.get('/namecompany',getcompanyname)   // here is find last four div company informations


export default router;
