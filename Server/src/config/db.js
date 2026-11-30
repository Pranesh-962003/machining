import mongoose from "mongoose";

const connectDb = async() => {

        await mongoose.connect(process.env.MONGODB_URI);
        console.log("data base connected Successfully");
        
   
};

export default connectDb;