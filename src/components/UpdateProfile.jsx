import axios from 'axios';
import React, { useState } from 'react'
import { BASE_URL } from '../utils/constant';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { addUser } from '../utils/userSlice';

const UpdateProfile =  () => {
  const user = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const [updateName,setupdateName]=useState(user?.firstName ?? "");
  const [updateLastName,setupdateLastName]=useState(user?.lastName ?? "");
  const [updateAge,setupdateAge]=useState(user?.age ?? "");
  const [updateAbout,setupdateAbout]=useState(user?.about ?? "");
  const [updateImageurl,setupdateImageurl]=useState(user?.photoUrl ?? "");
  const [updateSkills,setupdateSkills]=useState((user?.skills ?? []).join(", "));
    const [updateGender,setupdateGender]=useState(user?.gender ?? "");
  const dispatch=useDispatch();
  const handleProfileUpdate=async(updateName,updateLastName,updateAge,updateSkills,updateImageurl,updateAbout)=>{
    try{
    const res= await axios.patch(BASE_URL+"/user/profile/update",{
      firstName:updateName,
      lastName:updateLastName,
      age:updateAge,
      gender:updateGender,
      photoUrl:updateImageurl,
      skills:updateSkills.split(",").map((skill) => skill.trim()).filter(Boolean),
      about:updateAbout
    },{withCredentials:true});

dispatch(addUser(res.data.user));
    setMessage('Profile updated successfully.');
    
    }
    catch(err){
      setMessage(err.response?.data?.message || 'Unable to update profile. Please try again.');
    }
  }
  const handlesubmitbutton=(e)=>{
   e.preventDefault();
     handleProfileUpdate(
      updateName,updateLastName,updateAge,updateSkills,updateImageurl,updateAbout
     )
     
  }
  return (
<div className="editor-page flex items-center justify-center bg-linear-to-br from-[#171717] via-[#262522] to-[#111111] p-5">

  <div className="editor-card w-full max-w-lg bg-linear-to-br from-[#d6d3d1] via-[#c4bdb5] to-[#a8a29e] border border-[#78664f]/50 rounded-2xl p-8 shadow-2xl">

    <h2 className="text-3xl font-bold text-[#211c18] text-center mb-2">
      Update Profile
    </h2>

    <p className="text-[#292524]/75 text-center mb-8">
      Update your personal information
    </p>

    {message && <p role="status" className="text-[#211c18] mb-4">{message}</p>}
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
          onChange={(e) => setupdateSkills(e.target.value)}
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
          onClick={() => navigate("/profile")}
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