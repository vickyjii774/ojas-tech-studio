const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export async function api<T>(path:string, init:RequestInit = {}):Promise<T>{
 const response=await fetch(API_URL+path,{...init,headers:{"Content-Type":"application/json",...(init.headers||{})},cache:"no-store"});
 const data=await response.json().catch(()=>({message:"Unexpected server response"}));
 if(!response.ok) throw new Error(data.message||"Request failed");
 return data as T;
}
export {API_URL};
