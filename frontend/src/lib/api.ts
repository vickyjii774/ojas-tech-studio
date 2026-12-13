const API_URL = (process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "" : "http://localhost:5000/api")).replace(/\/$/, "");

export async function api<T>(path:string, init:RequestInit = {}):Promise<T>{
 if(!API_URL){
  throw new Error("The website API is not configured. Set NEXT_PUBLIC_API_URL to your deployed backend URL (including /api) in the frontend hosting settings, then redeploy.");
 }
 let response:Response;
 const isPublicGet=(init.method||"GET").toUpperCase()==="GET"&&path.startsWith("/public/");
 const requestOptions:RequestInit & {next?:{revalidate:number}}={
  ...init,
  headers:{"Content-Type":"application/json",...(init.headers||{})},
  ...(isPublicGet?{cache:"force-cache" as RequestCache,next:{revalidate:30}}:{cache:"no-store" as RequestCache})
 };
 try{
  response=await fetch(API_URL+path,requestOptions);
 }catch{
  throw new Error("Cannot reach the Ojas API. Check that the backend is deployed and NEXT_PUBLIC_API_URL points to its /api address. Also allow this website domain in the backend FRONTEND_URL setting.");
 }
 const data=await response.json().catch(()=>({message:"Unexpected server response"}));
 if(!response.ok) throw new Error(data.message||"Request failed");
 return data as T;
}
export {API_URL};
