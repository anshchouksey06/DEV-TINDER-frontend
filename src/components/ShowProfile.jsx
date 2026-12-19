

import axios from 'axios';
import React from 'react'
import { BASE_URL } from '../utils/constant';

const ShowProfile =  () => {
  const handleProfileRequest=async()=>{
    try{
    const getData= await axios.get(BASE_URL+"/user/profile,{}",{withCredentials:true});
    console.log(data)

    }
    catch(err){
      console.log(err);
    }
  }
  return (
    <div>
      
    </div>
  )
}

export default ShowProfile