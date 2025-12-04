"use client"
import DelData from "@/operations/delete"


export default function DeleteData({id}){
     const HandleSubmit = async () =>{
     const data =  await DelData(id);
     }
    return(
        <button onClick={HandleSubmit} className="bg-red-600 text-white font-semibold cursor-pointer text-lg rounded-lg p-2 mt-5"
        >Delete</button>
    )
}