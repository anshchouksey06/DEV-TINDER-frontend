import axios from "axios";
import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import {BASE_URL} from "../utils/constant"
import { useNavigate } from "react-router-dom";

export const LoginPage=()=>{
   const user = useSelector((store) => store.user);
    const dispatch=useDispatch();
    const [emailId,setemailId]=useState("tobby@gmail.com");
    const [password,setpassword]=useState("Stark@1234567");
  const navigate =useNavigate()
    //.======================= API CALLL==========================
const handleLogin=async ()=>{
try{
     if(user){
      return ;
     }
    const res=await axios.post(BASE_URL+"/user/login",{
   emailId,
   password,
},{withCredentials:true})
  

  dispatch(addUser(res.data.data));
  navigate("/Body")
}

catch(err){
console.log("STATUS:", err.response?.status);
    console.log("BACKEND MESSAGE:", err.response?.data);
    console.log("ERROR:", err.message);
}
}
  return(
    <div className=" mt-30 ml-130 bg-gray-800 flex-col border-2 border-black rounded-2xl h-120 w-120 justify-center text-2xl text-center items-center content-center  ">
     <div>
           <h1>Login </h1>
     </div>
      <div className="m-4 p-4 gap-4">
          <form  onSubmit={(e)=>e.preventDefault()} className=""action="login">
           <input className="m-4 p-4 gap-4 border-2 border-black rounded-2xl"  type="email"  value={emailId}
            onChange={(e)=>setemailId(e.target.value)}/>
           <input className=" m-4 p-4 gap-4 border-2 border-black rounded-2xl" type="password"  value={password}
            onChange={(e)=>setpassword(e.target.value)}
           />
           <button onClick={handleLogin} type="submit"className=" cursor-pointer m-4 p-4 gap-4 border-2 border-black rounded-2xl">sign in </button>
        </form>
      </div>
    </div>
  )
}