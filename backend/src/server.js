import "dotenv/config";import express from "express";import cors from "cors";import helmet from "helmet";import morgan from "morgan";import rateLimit from "express-rate-limit";import authRoutes from "./routes/auth.js";import publicRoutes from "./routes/public.js";import adminRoutes from "./routes/admin.js";import uploadRoutes from "./routes/upload.js";
const app=express();const port=Number(process.env.PORT||5000);
app.use(helmet());app.use(cors({origin:(process.env.FRONTEND_URL||"http://localhost:3000").split(",").map(x=>x.trim()),credentials:true}));app.use(express.json({limit:"1mb"}));app.use(morgan("dev"));
app.get("/api/health",(req,res)=>res.json({ok:true,service:"ojas-tech-studio-api"}));
app.use("/api/auth",rateLimit({windowMs:900000,limit:20}),authRoutes);app.use("/api/public",rateLimit({windowMs:900000,limit:100}),publicRoutes);app.use("/api/admin/upload",uploadRoutes);app.use("/api/admin",adminRoutes);
app.use((err,req,res,next)=>{console.error(err);if(err.name==="ZodError")return res.status(400).json({message:"Invalid input",issues:err.issues});if(err.code==="P2002")return res.status(409).json({message:"A record with this value already exists"});if(err.code==="P2025")return res.status(404).json({message:"Record not found"});res.status(500).json({message:"Internal server error"})});
app.listen(port,()=>console.log("Ojas Tech Studio API listening on "+port));
