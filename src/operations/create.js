"use server"
 import prisma from "@/lib/db"

export default async function CreateData({name, age, course, image}){
    if (!name || !age || !course || !image){
        return {error:"fill all the fields"}
    }
      try{
        await prisma.Studentinfo.create({
            data:{
                name,
                age:Number(age),
                course,
                image,
            }
        })
        return {success:"Registered successfuly"}
      } catch(error){
             console.error("something went wrong",error)
             return {error:"error is occured"}
      }
}

export async function GetData(){
        await prisma.Studentinfo.findMany()
}