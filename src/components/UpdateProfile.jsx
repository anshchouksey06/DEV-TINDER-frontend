import axios from 'axios';
import React, { useState } from 'react'
import { BASE_URL } from '../utils/constant';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';

const UpdateProfile =  () => {
  console.log("hello from update profile ......");
  const [updateName,setupdateName]=useState("");
  const [updateLastName,setupdateLastName]=useState("");
  const [updateAge,setupdateAge]=useState("");
  const [updateAbout,setupdateAbout]=useState("");
  const [updateImageurl,setupdateImageurl]=useState("");
  const [updateSkills,setupdateSkills]=useState([""]);
    const [updateGender,setupdateGender]=useState("");
  const dispatch=useDispatch();
  const handleProfileUpdate=async(updateName,updateLastName,updateAge,updateSkills,updateImageurl,updateAbout)=>{
    try{
    const res= await axios.patch(BASE_URL+"/user/profile/update",{
      firstName:updateName,
      lastName:updateLastName,
      age:updateAge,
      gender:updateGender,
      photoUrl:updateImageurl,
      skills:updateSkills,
      about:updateAbout
    },{withCredentials:true});
    console.log(res.data.user);
dispatch(addUser(res.data.user));   
    
    }
    catch(err){
      console.log(err);
        console.log("Error message:", err.response?.data);
  console.log("Status:", err.response?.status);
    }
  }
  const handlesubmitbutton=(e)=>{
   e.preventDefault();
     handleProfileUpdate(
      updateName,updateLastName,updateAge,updateSkills,updateImageurl,updateAbout
     )
     
  }
  const handleclosebutton=()=>{
 setupdateName("");
  setupdateLastName("");
  setupdateAge("");
  setupdateImageurl("");
    setupdateAbout("");
  setupdateSkills([""]);
  }
  return (
<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-[#171717] via-[#262522] to-[#111111] p-5">

  <div className="w-full max-w-lg bg-linear-to-br from-[#a8a29e] via-[#78716c] to-[#57534e] border border-[#78664f]/50 rounded-2xl p-8 shadow-2xl">

    <h2 className="text-3xl font-bold text-[#211c18] text-center mb-2">
      Update Profile
    </h2>

    <p className="text-[#292524]/75 text-center mb-8">
      Update your personal information
    </p>

    <form  onSubmit={handlesubmitbutton} className="flex flex-col gap-5">
 
      <div>
        <label className="block text-[#292524] font-medium mb-2">Image URL</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateImageurl}
          onChange={(e) => setupdateImageurl(e.target.value)}
          type="text"
          placeholder="Enter image URL"
        />
      </div>

      <div>
        <label className="block text-[#292524] font-medium mb-2">First Name</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateName}
          onChange={(e) => setupdateName(e.target.value)}
          type="text"
          placeholder="Enter first name"
        />
      </div>

      <div>
        <label className="block text-[#292524] font-medium mb-2">Last Name</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateLastName}
          onChange={(e) => setupdateLastName(e.target.value)}
          type="text"
          placeholder="Enter last name"
        />
      </div>

      <div>
        <label className="block text-[#292524] font-medium mb-2">Age</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateAge}
          onChange={(e) => setupdateAge(e.target.value)}
          type="number"
          placeholder="Enter age"
        />
      </div>

        <div>
        <label className="block text-[#292524] font-medium mb-2">About</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateAbout}
          onChange={(e) => setupdateAbout(e.target.value)}
          type="text"
          placeholder="Enter your About"
        />
      </div>




      <div>
        <label className="block text-[#292524] font-medium mb-2">Skills</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateSkills}
          onChange={(e) => setupdateSkills(e.target.value.split(","))}
          type="text"
          placeholder="Enter your skills"
        />
      </div>

          <div>
        <label className="block text-[#292524] font-medium mb-2">Gender</label>
        <input
          className="w-full p-3 rounded-lg bg-[#292524] border border-[#665039]/50 text-[#f5f0e8] placeholder-[#a8a29e] outline-none focus:border-[#a89070] focus:ring-2 focus:ring-[#a89070]/30 transition"
          value={updateGender}
          onChange={(e) => setupdateGender(e.target.value)}
          type="text"
          placeholder="Enter your Gender"
        />
      </div>



      <div className="flex gap-4 mt-3">

        <button
        
          type="submit"
          className="flex-1 p-3 rounded-lg bg-linear-to-r from-[#a89070] via-[#806849] to-[#665039] text-white font-semibold shadow-lg hover:brightness-110 active:scale-95 transition-all duration-300 cursor-pointer"
        >
          Submit Changes

        </button>

        <button
          onClick={()=>handleclosebutton}
          type="button"
          className="flex-1 p-3 rounded-lg bg-[#292524] border border-[#a89070]/60 text-[#d6c5ad] hover:bg-[#44403c] hover:border-[#a89070] transition-all duration-300 cursor-pointer"
        >
          Close Update
        </button>

      </div>

    </form>
  </div>
</div>

  )
}

export default UpdateProfile