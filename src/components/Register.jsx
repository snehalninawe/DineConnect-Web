import React, { useState } from 'react'
import UserLayout from './UserLayout'
import { FaUserCheck, FaUserPlus } from 'react-icons/fa'
import register from '../assets/register.png'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Link, useNavigate } from 'react-router-dom'

function Register() {
    const [formData,setFormData] = useState({
          first_name :'',
          last_name :'',
          email :'',
          mobile :'',
          password :'',
          confirm_password:'',
        })

    const navigate = useNavigate();
    

    const handleChange=(e)=>{
          const {name,value} = e.target;

          setFormData((prev)=>({
            ...prev,
            [name]:value,
          }))
        }

        const handleSubmit = async(e)=>{
                    e.preventDefault();

                  const {first_name ,last_name ,email ,mobile ,password ,confirm_password} = formData

                  if(password!=confirm_password){
                    toast.error("Password & Confirm Password do not match")
                    return;
                  }
            
                    try{
                
                    const response = await fetch('http://127.0.0.1:8000/api/register/',{
                      method:'POST',
                      headers:{"Content-Type":'application/json'},
                      body:JSON.stringify({first_name ,last_name ,email ,mobile ,password ,confirm_password})
                    });
                
                    const result = await response.json(); 
                
                    if(response.status === 201){
                      toast.success(result.message ||"You have successfully registered..!");
                      setFormData({
                            first_name :'',
                            last_name :'',
                            email :'',
                            mobile :'',
                            password :'',
                            confirm_password:'',
                      });
                      setTimeout(()=>{
                            navigate('/login')
                          },2000);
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
        <div className="row shadow-lg rounded-4">
            <div className="col-md-6 p-4">
                <h3 className='text-primary text-center mb-4'>
                    <FaUserPlus className='icon-fix me-2'/>User Registration
                </h3>

                <form onSubmit={handleSubmit}>
                    <div className='mb-3'>
                        <input type="text" className='form-control' name='first_name' onChange={handleChange}  value={formData.first_name} placeholder='First name' required />
                    </div>
                    <div className='mb-3'>
                        <input type="text" className='form-control' name='last_name' onChange={handleChange}  value={formData.last_name} placeholder='Last name' required />
                    </div>
                    <div className='mb-3'>
                        <input type="email" className='form-control' name='email' onChange={handleChange}  value={formData.email} placeholder='Enter email' required />
                    </div>
                    <div className='mb-3'>
                        <input type="password" className='form-control' name='password' onChange={handleChange}  value={formData.password} placeholder='Enter password' required />
                    </div>
                    <div className='mb-3'>
                        <input type="password" className='form-control' name='confirm_password' onChange={handleChange}  value={formData.confirm_password} placeholder='Confirm password' required />
                    </div>
                    <div className='mb-3'>
                        <input type="number" className='form-control' name='mobile' onChange={handleChange}  value={formData.mobile} placeholder='Enter mobile no.' required />
                    </div>

                    <button className='btn btn-primary w-100'><FaUserCheck className='icon-fix me-2'/> Register</button>

                    <div className='text-center p-4 w-100'>
                         Already have an account? <Link to='/login'>Login</Link>
                    </div>
                </form>
            </div>
            <div className="col-md-6 d-flex align-items-center justify-content-center">
                <div className='p-4 text-center'>
                    <img src={register} alt="" className='img-fluid' style={{maxHeight:'400px'}}/>
                    <h5 className='mt-3 text-primary'>Registration is fast,secure and free..!</h5>
                    <p className='text-muted small'>Join our food family and enjoy delicious food items..!</p>
                </div>
            </div>
        </div>
    </div>
    </UserLayout>
  )
}

export default Register
