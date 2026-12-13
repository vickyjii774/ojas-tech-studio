import "reflect-metadata";
import "dotenv/config";
import { NestFactory } from "@nestjs/core";
import { json } from "express";
import helmet from "helmet";
import { AppModule } from "./app.module.js";
async function bootstrap(){
  const app=await NestFactory.create(AppModule);
  app.use(helmet());
  const allowed=(process.env.FRONTEND_URL||"http://localhost:3000").split(",").map(x=>x.trim()).filter(Boolean);
  app.enableCors({origin:(origin,callback)=>{
    if(!origin||allowed.includes(origin))return callback(null,true);
    if(process.env.NODE_ENV!=="production"){
      try{const u=new URL(origin),o=u.hostname.split(".").map(Number),privateIp=o.length===4&&o.every(n=>Number.isInteger(n)&&n>=0&&n<=255)&&(o[0]===10||(o[0]===192&&o[1]===168)||(o[0]===172&&o[1]>=16&&o[1]<=31)||o[0]===127);if(u.protocol==="http:"&&u.port==="3000"&&(u.hostname==="localhost"||privateIp))return callback(null,true);}catch{}
    }
    return callback(new Error("Origin is not allowed by CORS"));
  },credentials:true});
  app.use(json({limit:"1mb"}));
  const port=Number(process.env.PORT||5000);
  await app.listen(port,"0.0.0.0");
  console.log("Ojas Tech Studio NestJS API listening on "+port);
}
bootstrap();
