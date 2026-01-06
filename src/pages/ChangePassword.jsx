import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import {useNavigate} from 'react-router-dom';
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaCheckCircle, FaKey } from 'react-icons/fa';

function ChangePassword() {
    const userId = localStorage.getItem('userId')
          const [formData,setFormData] = useState({
           currentPassword:'',
            newPassword:'',
            confirmPassword:'',
          });
          const navigate = useNavigate()
            
                useEffect(()=>{
                  if(!userId){
                      navigate('/login');
                      return;
                  }
                  },[]);
    
                  const handleChange=(e)=>{
                    setFormData({...formData,[e.target.name]:e.target.value})
                  }
    
                  const handleSubmit = async(e)=>{
                                      e.preventDefault();
                  
                                   
                                      try{
                                        if(formData.newPassword!=formData.confirmPassword){
                                            toast.error('New Password and Confirm Password do not match')
                                            return;
                                        }
                                  
                                      const response = await fetch(`http://127.0.0.1:8000/api/change_password/${userId}/`,{
                                        method:'POST',
                                        headers:{"Content-Type":'application/json'},
                                        body:JSON.stringify({current_password:formData.currentPassword ,new_password:formData.newPassword})
                                      });
                                  
                                      const result = await response.json(); 
                                  
                                      if(response.status === 200){
                                        toast.success(result.message ||"Password changed successfully..!");
                                      }
                                      else{
                                        toast.error(result.message||"Something went wrong");
                                      }
                                  }
                                  catch (error) {
                                      console.error(error);
                                      toast.error('error connecting to server')
                                  }
                                    }
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
        <div className='container py-5'>
            <h2 className='text-center text-danger mb-4 fw-bold p-3 rounded'>
                        <FaKey className='me-2 icon-fix'/>Update Password
                      </h2>
            
                      <form onSubmit={handleSubmit} className='card p-4 shadow-sm'>
                        
                          <div className="mb-3">
                            <label className='mb-1'>Current Password</label>
                            <input type="password" className='form-control' name='currentPassword' value={formData.currentPassword} onChange={handleChange} placeholder='Enter Current Password'/>
                          </div>
            
                          <div className="mb-3">
                            <label className='mb-1'>New Password</label>
                            <input type="password" className='form-control' name='newPassword' value={formData.newPassword} onChange={handleChange} placeholder='Enter New Password'/>
                          </div>
            
                          <div className="mb-3">
                            <label className='mb-1'>Confirm Password</label>
                            <input type="password" className='form-control' name='confirmPassword' value={formData.confirmPassword} onChange={handleChange} placeholder='Re-Enter New Password'/>
                          </div>
            
            
            
                        <button className='btn btn-warning mt-3 fw-semibold' type='submit'>
                          <FaCheckCircle className='me-2 icon-fix'/>Change Password
                        </button>
                      </form>
        </div>
    </UserLayout>
  )
}

export default ChangePassword
