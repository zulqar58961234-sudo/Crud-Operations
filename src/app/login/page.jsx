"use client";

import { useState } from "react"
import { useRouter } from "next/navigation";
import LogIn from "../actions/login";

export default function LoginPage(){

const [ email , Setemail] = useState("")
const [password , Setpassword] =useState("")
const [loading , Setloading] = useState("")
const [message , Setmessage] = useState("")
const router = useRouter();


async function HandleSubmit(e) {
  e.preventDefault();
  Setloading(true)
  const res = await LogIn({email , password})
  Setmessage(res?.error || res?.success || "Something went wrong")
  Setloading(false)
  Setemail("")
  Setpassword("")

 router.push("/dashboard");

}



    return(
        <main>
 <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-black to-gray-900 text-white px-4">
      {/* Form Box */}
      <div className="w-full max-w-md bg-gray-900 border border-gray-700 rounded-2xl p-8">
        
        
        <h1 className="text-3xl font-bold text-center mb-8 bg-gradient-to-r from-blue-400 to-blue-500 bg-clip-text text-transparent tracking-wide">
          LogIn
        </h1>
        <form onSubmit={HandleSubmit}
         className="space-y-6">
          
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
            }`}>{loading ? "LoggingIn....":"LogIn"}
        
          </button>
        </form>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-6 text-sm">
          Create An Account ?{" "}
          <a href="/signup" className="text-blue-400 hover:underline font-medium">
            Sign Up
          </a>
        </p>
        {message}
      </div>
    </div>
        </main>
    )
}