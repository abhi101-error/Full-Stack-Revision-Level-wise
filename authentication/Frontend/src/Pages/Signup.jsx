import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
const Signup = () => {
  let [name, setName] = useState();
  let [email, setEmail] = useState();
  let [password, setPassword] = useState();
  let [userName, setUserName] = useState();

  let signup = async (e) => {
    e.preventDefault();
    try {
      let data=await axios.post(
        "http://localhost:8000/api/signup",
        {
          name,
          email,
          password,
          userName,
        },
        { withCredentials: true }
      );
      console.log(data);
      
      alert(data.data.message);
      
    } catch (error) {
      alert(error.response.data.message)
      console.log(`${error} occured in creating account`);
    }
  };
  return (
    <div className="bg-black grid place-items-center h-screen">
      <div className="bg-amber-100 w-[400px] h-[500px] rounded-[10px]">
        <h1 className="text-center font-bold text-[29px] mt-7">Signup Here</h1>
        <form onSubmit={signup} className="form m-auto text-center mt-8">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter Your Name"
            className="w-[70%] text-[20px] p-2 border border-blue-900 rounded-[10px] mb-4"
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="Enter Your Email"
            className="w-[70%] text-[20px] p-2 border border-blue-900 rounded-[10px] mb-4"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="text"
            placeholder="Enter Your Password"
            className="w-[70%] text-[20px] p-2 border border-blue-900 rounded-[10px] mb-4"
          />
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            type="text"
            placeholder="Enter Your Username"
            className="w-[70%] text-[20px] p-2 border border-blue-900 rounded-[10px] mb-4"
          />{" "}
          <br />
          <button
            type="submit"
            className="bg-green-600 text-white p-2 text-[20px] mt-3 rounded-[10px] cursor-pointer px-5"
          >
            Signup
          </button>
          <Link to="/login">
            {" "}
            <p className="text-[14px] text-red-500 font-bold mt-4 cursor-pointer">
              {" "}
              Click here to login your account :)
            </p>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Signup;
