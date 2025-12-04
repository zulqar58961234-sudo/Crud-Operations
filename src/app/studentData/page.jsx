"use client";
import CreateData from "@/operations/create";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function StuData() {
  const [name, Setname] = useState("")
  const [age, Setage] = useState("")
  const [course, Setcourse] = useState("")
  const [image, Setimage] = useState("")
  const [message, Setmessage] = useState("")
  const router = useRouter()
  async function HandleSubmit(e){
    e.preventDefault();
    if(!image){
      Setmessage("select image file")
      return;
    }
    try {
  const formData = new FormData();
  formData.append("file", image);
  formData.append("upload_preset", "zulqar456");
  formData.append("cloud_name", "dawuimtir");

  const response = await fetch("https://api.cloudinary.com/v1_1/dawuimtir/image/upload", {
    method: "POST",
    body: formData,
  });

  const result = await response.json();

  if (!result.secure_url) {
    Setmessage("error in image handling");
  }

  const res = await CreateData({
    name,
    age,
    course,
    image: result.secure_url,
  });

  Setmessage(res.error || res.success);
  router.push("/dashboard")
} catch (error) {
  console.error(error);
}

  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#030712] to-[#0f172a] px-4">
      <form onSubmit={HandleSubmit} className="w-full max-w-md bg-[#0b1220] border border-[#1c2536] rounded-2xl p-8 shadow-xl">
        
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Get Enrolment
        </h2>

        {/* Image Upload */}
        <div className="flex flex-col items-center mb-5">
          <label className="text-gray-300 text-sm text">
            Image  </label>
            <input onChange={(e)=>Setimage(e.target.files[0])}
              type="file"
              accept="image/*"
              className="w-full mt-1 mb-4 p-3 rounded-lg bg-white text-black outline-none"
            />
         
          
        </div>

        {/* Full Name */}
        <label className="text-gray-300 text-sm">Full Name</label>
        <input onChange={(e) => Setname(e.target.value)}
        value={name}
          type="text"
          placeholder="Enter your name"
          className="w-full mt-1 mb-4 p-3 rounded-lg bg-white text-black outline-none"
        />

        <label className="text-gray-300 text-sm">Age</label>
        <input onChange={(e) => Setage(e.target.value)}
        value={age}
        
          type="num"
          placeholder="Enter your age"
          className="w-full mt-1 mb-4 p-3 rounded-lg bg-white text-black outline-none"
        />

        <label className="text-gray-300 text-sm">Courses</label>
        <select onChange={(e) => Setcourse(e.target.value)}
        value={course}
          type="Text"
          className="w-full mt-1 mb-6 p-3 rounded-lg bg-white text-black outline-none"
        >
          <option value="">Select your course</option>
         <option value="Web Development">Web Development</option>
         <option value="Digital Markting">Digital Markting</option>
         <option value="Graphic Designing">Graphic Designing</option>
         <option value="Basic IT">Basic IT</option>
        </select>

        {/* Button */}
        <button type="submit"
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 transition text-white font-semibold rounded-lg">
          Register
        </button>
        {message}
      </form>
    </div>
  );
}
