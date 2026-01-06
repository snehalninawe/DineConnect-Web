import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import {useNavigate} from 'react-router-dom';
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaSave, FaUserCircle } from 'react-icons/fa';

function ProfilePage() {
   const userId = localStorage.getItem('userId')
      const [formData,setFormData] = useState({
        first_name:'',
        last_name:'',
        email:'',
        mobile:'',
        reg_date:'',
      });
      const navigate = useNavigate()
        
            useEffect(()=>{
              if(!userId){
                  navigate('/login');
                  return;
              }
                  
                    fetch(`http://127.0.0.1:8000/api/user/${userId}/`)
                    .then(res => res.json())
                    .then(data=>{
                        setFormData(data)
                  })
                  
              },[userId]);

              const handleChange=(e)=>{
                setFormData({...formData,[e.target.name]:e.target.value})
              }

              const handleSubmit = async(e)=>{
                                  e.preventDefault();
              
                               
                                  try{
                              
                                  const response = await fetch(`http://127.0.0.1:8000/api/user/update/${userId}/`,{
                                    method:'PUT',
                                    headers:{"Content-Type":'application/json'},
                                    body:JSON.stringify({first_name:formData.first_name ,last_name:formData.last_name})
                                  });
                              
                                  const result = await response.json(); 
                              
                                  if(response.status === 200){
                                    toast.success(result.message ||"Profile updated successfully..!");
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
          <h2 className='text-center text-secondary mb-4 fw-bold'>
            <FaUserCircle className='me-2 icon-fix'/>My Profile
          </h2>

          <form onSubmit={handleSubmit} className='card p-4 shadow-sm'>
            <div className='row'>
              <div className="col-md-6">
                <label className='mb-1'>First Name</label>
                <input type="text" className='form-control' name='first_name' value={formData.first_name} onChange={handleChange}/>
              </div>

              <div className="col-md-6">
                <label className='mb-1'>Last Name</label>
                <input type="text" className='form-control' name='last_name' value={formData.last_name} onChange={handleChange}/>
              </div>

              <div className="col-md-6">
                <label className='mb-1'>Email</label>
                <input type="email" className='form-control' value={formData.email} onChange={handleChange} disabled/>
              </div>

              <div className="col-md-6">
                <label className='mb-1'>Mobile Number</label>
                <input type="number" className='form-control' value={formData.mobile} onChange={handleChange} disabled/>
              </div>

              <div className="col-md-6">
                <label className='mb-1'>Registration Date</label>
                <input type="text" className='form-control' value={new Date(formData.reg_date).toLocaleString()} onChange={handleChange} disabled/>
              </div>

            </div>

            <button className='btn btn-warning mt-3' type='submit'>
              <FaSave className='me-2 icon-fix'/>Update Profile
            </button>
          </form>
      
    </div>
    </UserLayout>
  )
}

export default ProfilePage
