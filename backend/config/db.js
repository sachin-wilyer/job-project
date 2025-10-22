import mongoose from "mongoose";
const connectDB=async()=>{
  try{
    const data = await mongoose.connect(process.env.MONGO_URL,{
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('connected in mongodb')
  }catch(err){console.log('your code not connected in mongodb')
    process.exit(1)
  }
}
export default  connectDB;