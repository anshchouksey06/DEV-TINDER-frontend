import axios from 'axios';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { BASE_URL } from '../utils/constant';
import { removeUser } from '../utils/userSlice';


const Header = () => { 

    const user = useSelector((store) => store.user);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [showMenu, setShowMenu] = useState(false);

    // Logout functionality
    const handleLogout = async () => {
        try {
            await axios.post(
                BASE_URL + "/user/logout",
                {},
                { withCredentials: true }
            );

            dispatch(removeUser());
            setShowMenu(false);
            navigate("/login");

        } catch (err) {
            console.log(err);
        }
    };

    const handleProfile = () => {
        setShowMenu(false);
        navigate("/UpdateProfile");
    };

      const handleProfileRequest = () => {
        setShowMenu(false);
        navigate("/ConnectionsRequest");
    };

    const handleView = () => {
        setShowMenu(false);
        navigate("/profile")
      
    };
    const handleConnection=()=>{
          setShowMenu(false);
        navigate("/Connections");

    }
    const handleFeed=()=>{
     navigate("/Body")
    }

    return (
        <div className='fixed top-0 left-0 flex w-full h-20 bg-linear-to-r from-[#090909] via-[#242424] to-[#111111] text-white border-b border-white/10 shadow-lg  items-center justify-between'>

            <div className='flex m-2 p-2 gap-x-2'>
                👩‍💻
                <h1>DEV TINDER</h1>
            </div>

            <div className='mr-10 flex items-center gap-x-8'>

                <button  onClick={handleFeed} className='px-6 py-3 rounded-xl
  bg-linear-to-r
  from-[#a89070] via-[#806849] to-[#665039]
  text-white font-semibold
  shadow-lg
  hover:brightness-110
  active:scale-95
  transition-all duration-300 cursor-pointer'>
                    {user ? "feed" : "logged out"}
                </button>

                {user && (
                    <div className='relative'>

                        <img
                            src={user.photoUrl}
                            alt={user.firstName}
                            className='w-12 h-12 rounded-full object-cover cursor-pointer'
                            onClick={() => setShowMenu(prev => !prev)}
                        />

                        {showMenu && (
                            <div className='absolute right-0 top-14 bg-white text-black w-40 rounded-lg shadow-lg p-2 flex flex-col gap-2'>

                                <button onClick={handleView}
                                    className='p-2 hover:bg-gray-200 rounded-md text-left'>
                                    View Profile
                                </button>

                                <button onClick={handleProfile}
                                    className='p-2 hover:bg-gray-200 rounded-md text-left'>
                                    Edit Profile
                                </button>



                                <button onClick={handleProfileRequest}
                                    className='p-2 hover:bg-gray-200 rounded-md text-left'>
                                  profile Requests
                                </button>

                               


                                <button onClick={handleConnection}
                                    className='p-2 hover:bg-red-100 text-red-600 rounded-md text-left'>
                                    Connections
                                </button>


                                <button onClick={handleLogout}
                                    className='p-2 hover:bg-red-100 text-red-600 rounded-md text-left'>
                                    Logout
                                </button>

                            </div>
                        )}

                    </div>
                )}

            </div>
        </div>
    );
};

export default Header;