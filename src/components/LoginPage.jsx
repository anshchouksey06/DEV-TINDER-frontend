import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addUser } from "../utils/userSlice";
import { BASE_URL } from "../utils/constant";

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [emailId, setEmailId] = useState("@gmail.com");
 
const [Name,setName]=useState("");
  const [LastName,setLastName]=useState("");
  const [Age,setAge]=useState("");
  const [Imageurl,setImageUrl]=useState("");
  const [Skills,setSkills]=useState([]);
    const [Gender,setGender]=useState("");
      const [About,setAbout]=useState("");
  const [signup,setsignUp]=useState(false);
  const [password, setPassword] = useState("Stark@1234567");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await axios.post(
        BASE_URL + "/user/login",
        { emailId, password },
        { withCredentials: true }
      );
      dispatch(addUser(res?.data?.data));
      navigate("/Body");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data || "Login failed");
      console.log("STATUS:", err.response?.status);
      console.log("BACKEND MESSAGE:", err.response?.data);
    }
  };
  const handleSignUp=async (e)=>{
    e.preventDefault();
    console.log("in handle sign up")
    try{
        const getuerinfo=await axios.post(BASE_URL+"/user/signUp",{
          emailId:emailId,
          password:password,
       firstName:Name,
      lastName:LastName,
      age:Age,
      gender:Gender,
      about:About,
      photoUrl:Imageurl,
      skills:Skills,
      },{withCredentials:true});
      console.log(getuerinfo);
      dispatch(addUser(getuerinfo?.data?.data))
    navigate("/Body");
    }catch(err){
  setError(err.response?.data?.message || err.response?.data || "sgn up  failed");
      console.log("STATUS:", err.response?.status);
      console.log("BACKEND MESSAGE:", err.response?.data);
    }
}
 
  return (
    <div className="auth-card mx-auto w-full max-w-md
    
     bg-linear-to-br
  from-[#a8a29e]
  via-[#78716c]
  to-[#57534e]
  rounded-2xl
  p-8
  shadow-2xl
  border border-white/10
    
    
 text-white">
      <h1 className="text-3xl text-center mb-6">{signup?"Sign Up":"Login"}</h1>

      <form onSubmit={signup?handleSignUp : handleLogin} className="flex flex-col gap-4">
        <input
         className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="email" 
          placeholder="Email"
          value={emailId}
          onChange={(e) => setEmailId(e.target.value)}
          required
        />
        <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
           {signup &&
          <>
        <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="text"
          placeholder="your name"
          value={Name}
          onChange={(e) => setName(e.target.value)}
          required
        />


          <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="text"
          placeholder="last name"
          value={LastName}
          onChange={(e) => setLastName(e.target.value)}
          required
        />



          <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="Number"
          placeholder="Age"
          value={Age}
          onChange={(e) => setAge(e.target.value)}
          required
        />


          <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="text"
          placeholder="gender"
          value={Gender}
          onChange={(e) => setGender(e.target.value)}
          required
        />

  <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="text"
          placeholder="your words on youself"
          value={About}
          onChange={(e) => setAbout(e.target.value)}
          required
        />


  <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="text"
          placeholder="skills"
          value={Skills.join(",")}
          onChange={(e) => setSkills(e.target.value.split(","))}
          required
        />

         <input
          className="
  w-full p-3 rounded-lg
  bg-[#292524]
  border border-[#57534e]
  text-[#f5f5f4]
  placeholder-[#a8a29e]
  focus:outline-none
  focus:ring-2 focus:ring-[#a8a29e]
"
          type="text"
          placeholder="image url"
          value={Imageurl}
          onChange={(e) => setImageUrl(e.target.value)}
          required
        />



</>
          }

        {error && <p className="text-red-400 text-sm">{String(error)}</p>}

        <button
          type="submit"
         className="
  px-6 py-3 rounded-xl
  bg-linear-to-r
  from-[#a89070] via-[#806849] to-[#665039]
  text-white font-semibold
  shadow-lg
  hover:brightness-110
  active:scale-95
  transition-all duration-300
"
        >
         { signup? "signup":"signin"}
        </button>
         
         <button type="button" onClick={()=>setsignUp(!signup)} className="cursor-pointer">
          {signup ? "Already have an account? Login" : "Not signed up yet? Sign Up"}
         </button>
      
       
      </form>
    </div>
  );
};