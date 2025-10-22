import mongoose from "mongoose";
const Student = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
      email:{
        type:String,
        require:true
    }, password:{
        type:String,
        require:true
    }, verifyopt:{
        type:String,
        require:true
    }, 
     verifyExpireotp:{
        type:Number,
        default:0,
    },
     isAuthenticated:{
        type:Boolean,
        default:false
    },
     resetotp:{
        type:String,
        default:""
    },
    resetExpireotp:{
        type:Number,
        default:0,
    } 
})
const Store = mongoose.model('ecomerce',Student)
export default Store