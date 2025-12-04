"use client";

import { DataUpdate } from "@/operations/change";
import { useState } from "react";

export default function GetSingleData({ data }) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState(null);

  async function HandleSubmit(e) {
    e.preventDefault();

    if (!image) {
      setMessage("Please select an image file");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", image);
      formData.append("upload_preset", "zulqar456");
      formData.append("cloud_name", "dawuimtir");

      const response = await fetch(
        "https://api.cloudinary.com/v1_1/dawuimtir/image/upload",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      const res = await DataUpdate({
        id: data.id,
        name,
        age,
        course,
        image: result.secure_url,
      });

      setMessage(res.error || res.success);
    } catch (error) {
      console.error("Something went wrong", error);
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-[#030712] to-[#0f172a] px-4">
      <form
        onSubmit={HandleSubmit}
        className="w-full max-w-md bg-[#0b1220] border border-[#1c2536] rounded-2xl p-8 shadow-xl"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-blue-400">
          Get Enrolment
        </h2>

        {/* Image Upload */}
        <div className="flex flex-col items-center mb-5">
          <label className="text-gray-300 text-sm">Image</label>
          <input
            onChange={(e) => setImage(e.target.files[0])}
            type="file"
            accept="image/*"
            className="w-full mt-1 mb-4 p-3 rounded-lg bg-white text-black outline-none"
          />
        </div>

        {/* Name Input */}
        <label className="text-gray-300 text-sm">Full Name</label>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="Enter your name"
          className="w-full mt-1 mb-4 p-3 rounded-lg bg-white text-black outline-none"
        />

        {/* Age Input */}
        <label className="text-gray-300 text-sm">Age</label>
        <input
          onChange={(e) => setAge(e.target.value)}
          value={age}
          type="number"
          placeholder="Enter your age"
          className="w-full mt-1 mb-4 p-3 rounded-lg bg-white text-black outline-none"
        />

        {/* Course Select */}
        <label className="text-gray-300 text-sm">Courses</label>
        <select
          onChange={(e) => setCourse(e.target.value)}
          value={course}
          className="w-full mt-1 mb-6 p-3 rounded-lg bg-white text-black outline-none"
        >
          <option value="">Select your course</option>
          <option value="Web Development">Web Development</option>
          <option value="Digital Marketing">Digital Marketing</option>
          <option value="Graphic Designing">Graphic Designing</option>
          <option value="Basic IT">Basic IT</option>
        </select>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 transition text-white font-semibold rounded-lg"
        >
          Register
        </button>

        {/* Message */}
        {message && <p className="text-red-500 mt-2 text-center">{message}</p>}
      </form>
    </div>
  );
}
