"use server"
export async function SignUp({name, email , password}){
    if(!name || !email || !password){
        return {error:"Sab Kuch Likh Bahi"}
    }
    try{
        await prisma.user.create({
            data : {
                name,
                email,
                password
        }
        });
        return{success:"Data Saved Successfully"}
}
catch(error){
    console.error("Something Went Worg",error)
    return {error:"Data Storing Failed"}
}
}