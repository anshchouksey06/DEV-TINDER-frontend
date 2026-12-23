

import axios from 'axios';
import React from 'react'
import { BASE_URL } from '../utils/constant';

const UpdateProfile =  () => {
  console.log("hello from show prfile ......")
  const handleProfileRequest=async()=>{
    try{
    const res= await axios.get(BASE_URL+"/user/profile/view",{withCredentials:true});
    console.log(res?.data?.data);
   

    }
    catch(err){
      console.log(err);
    }
  }
  return (
    <div>
      hello world 

    </div>
  )
}

export default UpdateProfile