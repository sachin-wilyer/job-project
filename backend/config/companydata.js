import mongoose from "mongoose";
// data fetch the mongoose
const datacompany = new mongoose.Schema(
  {
    company: String,
    role: String,
    salary: Number,
  },
  {
    collection: "companydata",
  }
);
const Companydata = mongoose.model("company", datacompany);
export default Companydata;




// create for profile mongoose
const profileimage = new mongoose.Schema({
  profile: {
    type: String,
  },
});
export const Profileimage = mongoose.model("profileimage", profileimage);


// create for show the data last company name 
const companyname = new mongoose.Schema({
  image: String,
  position: String,
  company: String,
  salary: Number,
},{
  collection:'companyname',
});
export const Companyname = mongoose.model("newcompany",companyname);
