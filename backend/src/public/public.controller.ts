import { BadRequestException, Body, Controller, Get, NotFoundException, Param, Post } from "@nestjs/common";
import { Resend } from "resend";
import { z } from "zod";
import { StorageService } from "../storage/storage.service.js";
@Controller("api/public")
export class PublicController {
  constructor(private readonly store: StorageService) {}
  @Get("settings") async settings() { const db=await this.store.read(); return Object.fromEntries(db.siteSettings.map((x:any)=>[x.key,x.value])); }
  @Get("team") async team() { const db=await this.store.read(); return db.team.filter((x:any)=>x.published!==false).sort((a:any,b:any)=>(a.order||0)-(b.order||0)); }
  @Get("home") async home() { const db=await this.store.read(); const newest=(a:any,b:any)=>String(b.createdAt||b.publishedAt||"").localeCompare(String(a.createdAt||a.publishedAt||"")); return { services:db.services.filter((x:any)=>x.published!==false).sort((a:any,b:any)=>(a.order||0)-(b.order||0)), projects:db.projects.filter((x:any)=>x.published!==false&&x.featured===true).sort(newest).slice(0,6) }; }
  @Get("services") async services() { const db=await this.store.read(); return db.services.filter((x:any)=>x.published!==false).sort((a:any,b:any)=>(a.order||0)-(b.order||0)); }
  @Get("projects") async projects() { const db=await this.store.read(); return db.projects.filter((x:any)=>x.published!==false).sort((a:any,b:any)=>String(b.createdAt||b.publishedAt||"").localeCompare(String(a.createdAt||a.publishedAt||""))); }
  @Get("insights") async insights() { const db=await this.store.read(); return db.insights.filter((x:any)=>x.published!==false).sort((a:any,b:any)=>String(b.createdAt||b.publishedAt||"").localeCompare(String(a.createdAt||a.publishedAt||""))); }
  @Get("insights/:slug") async insight(@Param("slug") slug:string) { const db=await this.store.read(); const item=db.insights.find((x:any)=>x.slug===slug&&x.published!==false); if(!item) throw new NotFoundException({message:"Article not found"}); return item; }
  @Post("inquiries") async inquiry(@Body() body:any) {
    const parsed=z.object({name:z.string().trim().min(2).max(100),email:z.string().email().max(254),service:z.string().min(2).max(100),message:z.string().trim().min(10).max(5000)}).safeParse(body);
    if(!parsed.success) throw new BadRequestException({message:"Invalid input",issues:parsed.error.issues});
    const data=parsed.data, db=await this.store.read(), now=this.store.now();
    const inquiry={id:this.store.id(),...data,status:"NEW",createdAt:now,updatedAt:now}; db.inquiries.unshift(inquiry); await this.store.write(db);
    const settings=Object.fromEntries(db.siteSettings.map((x:any)=>[x.key,x.value]));
    const recipient=String(settings.contactEmail||settings.inquiryEmail||settings.companyEmail||process.env.CONTACT_TO_EMAIL||"").trim();
    if(process.env.RESEND_API_KEY&&recipient&&process.env.CONTACT_FROM_EMAIL){
      const sent=await new Resend(process.env.RESEND_API_KEY).emails.send({from:process.env.CONTACT_FROM_EMAIL,to:recipient,replyTo:data.email,subject:"New Ojas enquiry: "+data.name,text:"Name: "+data.name+"\nEmail: "+data.email+"\nService: "+data.service+"\n\n"+data.message});
      if(!sent.error){db.outboundEmails.unshift({id:this.store.id(),inquiryId:inquiry.id,to:recipient,subject:"New Ojas enquiry: "+data.name,message:"Notification for "+data.email,sentAt:this.store.now(),providerId:sent.data?.id||null,status:"SENT",kind:"INQUIRY_NOTIFICATION"});await this.store.write(db);}
    }
    return {ok:true,id:inquiry.id,message:"Enquiry received"};
  }
}
