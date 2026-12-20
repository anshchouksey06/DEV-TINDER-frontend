import React from 'react'
import { useSelector } from 'react-redux'


const Profile = () => {
 const userinfo=useSelector((store)=>store.user);

  return (
    <div></div>
  )
}

export default Profile