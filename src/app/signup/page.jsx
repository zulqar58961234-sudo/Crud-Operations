"use client";
import { SignUp } from "../actions/signup";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function SignupPage() {

const[name, Setname] = useState("")
const[email,Setemail] = useState("")
const[password,Setpassword] = useState("")
const[message,Setmessage] = useState("")
const[loading,Setloading] = useState(false)
const router = useRouter();
async function HandleSubmit(e) {
  e.preventDefault();
  Setloading(true)
  const res = await SignUp({name , email , password})
  Setmessage(res.error || res . success)
  Setloading(false)
  Setname("")
  Setemail("")
  Setpassword("")
  router.push("/dashboard")
}

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-black to-gray-900 text-white px-4">
      {/* Form Box */}
      <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-2xl p-8">
        
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent tracking-wide">
          SignUp
        </h1>

        {/* Form */}
        <form onSubmit={HandleSubmit}
         className="space-y-6">
          {/* Full Name */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">Full Name</label>
            <input onChange={(e)=>Setname(e.target.value)}
            value={name}
              type="text"
              placeholder="Enter your name"
              className="w-full px-4 py-2.5 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">Email Address</label>
            <input onChange={(e)=>Setemail(e.target.value)}
            value={email}
              type="email"
              placeholder="Enter your email"
              className="w-full px-4 py-2.5 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-2 text-sm font-medium text-gray-300">Password</label>
            <input onChange={(e)=>Setpassword(e.target.value)}
            value={password}
              type="password"
              placeholder="Enter your password"
              className="w-full px-4 py-2.5 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg ${
              loading ? "cursor-not-allowed" : "cursor-pointer"
            }`}>{loading ? "saving....":"SignUp"}
            
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Already have an account?{" "}
          <a href="login" className="text-blue-400 hover:underline font-medium">
            Log In
          </a>
        </p>
        {message}
      </div>
    </div>
  );
}
