import dns from 'dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import express, { urlencoded } from "express";
import dotenv from "dotenv"
import databaseConnection from "./config/database.js";
import cookieParser from "cookie-parser"
import userRoute from "./routes/userRoute.js"
import postRoute from "./routes/PostRoute.js"
import cors from "cors"



dotenv.config({
    path:".env"
})

databaseConnection()
const app = express();

//middlewares

app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true, // allow cookies to be sent
  })
)

app.use(express.urlencoded({
    extended:true
}));
app.use(express.json())
app.use(cookieParser())


//route
app.use("/api/v1/user" ,userRoute )

app.use("/api/v2/post" ,postRoute )



app.get(
    "/home",(req,res)=>{
        res.status(200).json({
            message:"coming from backend"
        })
    }
)
const PORT = process.env.PORT; 
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
})
