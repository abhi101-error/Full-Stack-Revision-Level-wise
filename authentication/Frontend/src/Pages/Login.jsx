import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
  let [email, setEmail] = useState();
  let [password, setPassword] = useState();
  let handelSignin = async (e) => {
    e.preventDefault();
    try {
      let response = await axios.post("http://localhost:8000/api/login", {
        email,
        password,
      });
      alert(response.data.message);
    } catch (error) {
      alert(error.response.data.message);
    }
  };
  return (
    <div className="bg-black grid place-items-center h-screen">
      <div className="bg-amber-100 w-[400px] h-[350px] rounded-[10px]">
        <h1 className="text-center font-bold text-[29px] mt-7">Login Here</h1>
        <form onSubmit={handelSignin} className="form m-auto text-center mt-8">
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
          <br />
          <button className="bg-green-600 text-white p-2 text-[20px] mt-3 rounded-[10px] cursor-pointer px-5">
            Login
          </button>
          <Link to="/signup">
            {" "}
            <p className="text-[14px] text-red-500 font-bold mt-4 cursor-pointer">
              {" "}
              Click here to create your account :)
            </p>
          </Link>
        </form>
      </div>
    </div>
  );
};

export default Login;
