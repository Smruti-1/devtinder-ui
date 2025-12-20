import React, { useState } from "react";
import axios from "axios";
import { addUser } from "./utils/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [emailId, setEmailId] = useState("Rahul@gmail.com");
   const [password, setPassword] = useState("Rahul@123");
const dispatch = useDispatch()
 const navigate = useNavigate()
 
   const handleLogin = async() => {
    try{
      const result = await axios.post("http://localhost:3009/login",{
      emailId,
      password,
    },
    {withCredentials: true}
  );
  console.log(result.data);
  dispatch(addUser(result.data));
  return navigate("/")
  }catch(err){
    console.error(err.message?.data || err.message)
  }
   };


  return (
    <div className="flex justify-center my-10 ">
      <div className="card w-96 bg-slate-900 text-white shadow-xl rounded-xl">
        <div className="card-body ">
          <h2 className="card-title justify-center">Login</h2>

          {/* Email */}
          <div className="w-full mt-4">
            <p className="text-sm text-gray-300 mb-1 text-left">
              Email Id
            </p>
            <input
              type="email"
              value={emailId}
              className="input input-bordered w-full py-2 bg-slate-600 text-white rounded-xl"
              onChange={(e)=> setEmailId(e.target.value)}
            />
          </div>

          {/* Password */}
          <div className="w-full mt-5">
            <p className="text-sm text-gray-300 mb-1 text-left">
              Password
            </p>
            <input
              type="text"
              value={password}
              className="input input-bordered py-2 w-full bg-slate-600 text-white rounded-xl"
               onChange={(e)=> setPassword(e.target.value)}
            />
          </div>

          {/* Button */}
          <div className="card-actions mt-6">
            <button className="bg-pink-400 text-white px-6 py-2 rounded-xl" onClick={handleLogin}>
Login
</button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
