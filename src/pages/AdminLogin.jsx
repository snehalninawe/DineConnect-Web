import React, { useState } from 'react'
import { FaUserAlt } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaSignInAlt } from "react-icons/fa";
import '../styles/admin.css'
import admin_bg from '../assets/admin_bg.jpg'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useNavigate } from 'react-router-dom'
import UserLayout from '../components/UserLayout'

function AdminLogin() {

  const navigate = useNavigate();

  const [username,setUsername] = useState('');
  const [password,setPassword] = useState('');

  const handleLogin = async(e)=>{
    e.preventDefault();

    const response = await fetch('http://127.0.0.1:8000/api/admin-login/',{
      method:'POST',
      headers:{"Content-Type":'application/json'},
      body:JSON.stringify({username,password})
    });

    const data = await response.json(); 

    if(response.status === 200){
      toast.success(data.message);
      localStorage.setItem('adminUser',username);
      setTimeout(()=>{
        navigate('/admin-dashboard');
      },2000)
    }
    else{
      toast.error(data.message)
    }
  }
  return (
    <UserLayout>

    <div className='d-flex justify-content-center align-items-center vh-100' 
    style={{backgroundImage:`url(${admin_bg})` ,backgroundSize:'cover'}}>
      <div className='card p-4 shadow-lg' style={{maxWidth:'400px',width:'100%'}}>
        <h4 className='text-center'>
          <FaUserAlt className='me-2 icon-fix'/>Admin Login
        </h4>

        <form onSubmit={handleLogin}>
          <div className='mb-3'>
            <label className='form-label'><FaUserAlt className='me-2 icon-fix'/>Username</label>
            <input type="text" className='form-control' onChange={(e)=>setUsername(e.target.value)} value={username} placeholder='Enter admin username' required />
          </div>

          <div className='mb-3'>
            <label className='form-label'><FaLock className='me-2 icon-fix'/>Password</label>
            <input type="password" className='form-control' onChange={(e)=>setPassword(e.target.value)} value={password} placeholder='Enter admin password' required />
          </div>

          <button type='submit' className='btn btn-primary w-100 mt-3'>
              <FaSignInAlt className='me-1'/>Login
          </button>
        </form>
      </div>
      <ToastContainer position='top-center' autoClose={2000}/>
      
    </div>
    </UserLayout>
  )
}

export default AdminLogin
