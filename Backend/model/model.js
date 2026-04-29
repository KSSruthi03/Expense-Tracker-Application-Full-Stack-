// models/User.js
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
});


 const TrackerModel =  mongoose.model("User", userSchema);

 export default TrackerModel;