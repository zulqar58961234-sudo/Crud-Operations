"use server"
import Jwt from "jsonwebtoken"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
export default async function getSession(){
    const cookiesStore = cookies()
    const cookie = cookiesStore.get("Auth")
    const token = cookie?.value
    const SECRET = "my-key"

 if(!token) {
    redirect("/login")
 }
try{
    Jwt.verify(token, SECRET)
}catch(error){
    redirect("/login")
}
return token 
}