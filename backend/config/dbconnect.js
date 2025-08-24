import mongoose from "mongoose";

export const connectDB = () =>{
   let DB_URI = "";

   if(process.env.NODE_ENV === "DEVELOPMENT"){
      DB_URI = process.env.DB_LOCAL;
   }else{
      DB_URI = process.env.DB_URI;
   }
    mongoose.connect(DB_URI).then((con)=>{
        console.log(`MongoDB Database connected with HOST: ${con?.connection?.host}`);
    })
}