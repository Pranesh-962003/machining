import express from "express";
import cors from "cors"
import dotenv from 'dotenv'
import connectDb from "./src/config/db.js";
import Orderrouter from "./src/routes/orderRoutes.js";
dotenv.config();

const app = express()

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

connectDb();

const port = process.env.PORT || 6001;



app.use('/api',Orderrouter)

app.get('/',(req,res)=>{
    try {
        res.status(200).json({success:true, message:"Server is running"})
    } catch (error) {
        console.log(error);
        
    }
})
app.listen(port,()=>{
    console.log("server is running on port "+ port);
})