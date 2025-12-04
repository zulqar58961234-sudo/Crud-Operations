import GetData from "@/operations/read";
import getSession from "../actions/session";
import Image from "next/image";
import Link from "next/link";
import DeleteButton from "../component/delete";
import DeleteData from "../component/data-delete";



export default async function Dashboard() {
  const Token = await getSession()
  const data = await GetData();
  return (
   <main>
<nav className="bg-black/70 backdrop-blur-md border-b border-white/20 px-6 py-3 flex justify-between items-center">
  <h1 className="text-2xl font-semibold text-white font-bold tracking-wide">
    Dashboard
  </h1>

  <div className="flex text-white font-bold items-center gap-6">
    <Link
      href="/studentData"
      className="text-black text-white font-bold font-medium transition"
    >
      Enroll Now
    </Link>

    <DeleteButton />
  </div>
</nav>

    <section className="grid mt-30 grid-cols-5 gap-6">
      {data.map((item) =>
      <div className="p-5 rounded-3xl shadow-[0_0_10px_#57595B] font-semibold text-black border-1 border-gray-300 text-center"
       key={item.id}>
        <Image className="h-[250px] object-cover rounded-xl shadow-lg w-[300px]"
        width={1000} height={1000}
        src={item.image}  alt="" />
        <h1>{item.name}</h1> 
        <p>{item.course}</p>
        <div className="flex flex-row items-center justify-center gap-4 text-center ">
          <Link href={`/update/${item.id}`}
          className="bg-black text-white font-semibold cursor-pointer text-lg rounded-lg p-2 mt-5">Update</Link>
        <DeleteData id={item.id}/>
        </div>
      </div>
      )}
    
    </section>
    
  
   </main>
  );
}
