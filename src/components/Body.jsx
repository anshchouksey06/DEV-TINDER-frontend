import Header from "./Header"
import Footer from "./Footer"
import { LoginPage } from "./LoginPage"
import axios from "axios"
import { BASE_URL } from "../utils/constant"
import { useDispatch } from "react-redux"

import { removeUser } from "../utils/userSlice"
export const  Body=()=>{
 
  const handleProfileRequest=async()=>{
    try{
    const getData= await axios.get(BASE_URL+"/user/profile,{}",{withCredentials:true});
    console.log(data)

    }
    catch(err){
      console.log(err);
    }
  }
 return(
         
        
    <div>
      
    </div>

    )
  
}