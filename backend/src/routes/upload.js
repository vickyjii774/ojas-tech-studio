import {Router} from "express";
import multer from "multer";
import {v2 as cloudinary} from "cloudinary";
import {requireAuth} from "../middleware/auth.js";
const router=Router();
const storage=multer.memoryStorage();
const uploadImage=multer({storage,limits:{fileSize:5*1024*1024},fileFilter:(req,file,cb)=>{if(["image/jpeg","image/png","image/webp","image/gif"].includes(file.mimetype))cb(null,true);else cb(new Error("Unsupported image format"));}});
router.post("/",requireAuth,uploadImage.single("image"),async(req,res,next)=>{try{if(!req.file)return res.status(400).json({message:"Choose an image"});if(!process.env.CLOUDINARY_CLOUD_NAME||!process.env.CLOUDINARY_API_KEY||!process.env.CLOUDINARY_API_SECRET)return res.status(503).json({message:"Cloudinary is not configured"});cloudinary.config({cloud_name:process.env.CLOUDINARY_CLOUD_NAME,api_key:process.env.CLOUDINARY_API_KEY,api_secret:process.env.CLOUDINARY_API_SECRET});const result=await new Promise((resolve,reject)=>{const stream=cloudinary.uploader.upload_stream({folder:"ojas-tech-studio"},(err,data)=>err?reject(err):resolve(data));stream.end(req.file.buffer)});res.status(201).json({url:result.secure_url,publicId:result.public_id});}catch(err){next(err)}});
export default router;
