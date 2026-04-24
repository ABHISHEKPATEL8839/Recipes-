import mongoose from "mongoose";
import {MONGODB_URI} from './db.js'

mongoose.connect(MONGODB_URI)
.then(()=>{
console.log("server conneted")
})
.catch((err)=>{
console.log("server not conneted",err)
})
export default mongoose