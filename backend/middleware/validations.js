import Joi from 'joi'
export const signupvalidations = async(req,res,next)=>{
const schma = Joi.object({
    name:Joi.string().min(2).max(100).required(),
    email:Joi.string().email().required(),
    password:Joi.string().min(4).max(40).required(),
})
const {error}= schma.validate(req.body);
if(error){
    res.status(404).json({message:"bad requiest"});
}
next()
}

export const loginvalidations=async(req,res,next)=>{
    const schma = Joi.object({
        email:Joi.string().email().required(),
        password:Joi.string().min(4).max(40).required()
    })
    const{error} = schma.validate(req.body)
    if(error){
        res.status(400).json({
            message:"bad requiest"
        })
    }
    next()
}
