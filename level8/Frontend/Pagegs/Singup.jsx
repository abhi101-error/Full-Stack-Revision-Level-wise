import React, { useState } from "react";
import axios from "axios";
const Singup = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [Password, setPassword] = useState("");
  let [username, setusername] = useState("");
  let submit = async() => {
    try{
   await axios
      .post("http://localhost:8000/", {
        name,
        email,
        Password,
        username,
      })
       console.log("✅ Signup Successful:");
      alert("Signup successful!");
    } catch (error) {
      console.error("❌ Error occurred during signup:", error);
      alert("Signup failed! Check your backend connection.");
    }
  };
  return (
    <div className="bg-gradient-to-r from-purple-500 via-red-500 to-yellow-500 h-screen grid place-items-center">
      <div className="text-center bg-white shadow-xl/20 border-amber-600 h-[400px] w-[300px] rounded-[40px] ">
        <h1 className="font-bold text-[25px] p-2 underline ">Sign Up</h1>
        <div className="flex gap-3 text-[19px] border-[#8080808a] border-[1px] w-fit m-auto rounded-[10px] items-center mt-4 mb-4">
          <p className="cursor-pointer font-medium bg-[#833AB4] text-white p-[2px] px-5 rounded-[10px]">
            Signup
          </p>
          <p className=" bg-[#833AB4] cursor-pointer text-white p-[2px] px-5 rounded-[10px] hidden">
            signup
          </p>
          <p className="px-3 font-medium cursor-pointer">Login</p>
        </div>
        <div className="form">
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            type="text"
            placeholder="name"
            className="border-[grey] border-1 m-2 rounded-[10px] px-2 py-1"
          />
          <input
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
            }}
            type="text"
            placeholder="Email"
            className="border-[grey] border-1 m-2 rounded-[10px] px-2 py-1"
          />
          <input
            value={Password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            type="text"
            placeholder="Password"
            className="border-[grey] border-1 m-2 rounded-[10px] px-2 py-1"
          />
          <input
            value={username}
            onChange={(e) => {
              setusername(e.target.value);
            }}
            type="text"
            placeholder="username"
            className="border-[grey] border-1 m-2 rounded-[10px] px-2 py-1"
          />
          <br />
          <button
            className="bg-[#833AB4] text-white px-2 py-1 rounded-[10px] text-[20px]  cursor-pointer"
            onClick={submit}
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Singup;
