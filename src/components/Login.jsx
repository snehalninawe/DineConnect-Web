import React, { useState } from 'react'
import UserLayout from './UserLayout'
import { FaSignInAlt } from 'react-icons/fa'
import login from '../assets/login.jpg'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { Link, useNavigate } from 'react-router-dom'

function Login() {
    const [formData,setFormData] = useState({
              emailcont :'',
              password :'',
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
    
                      const {emailcont ,password } = formData
    
                
                        try{
                    
                        const response = await fetch('http://127.0.0.1:8000/api/login/',{
                          method:'POST',
                          headers:{"Content-Type":'application/json'},
                          body:JSON.stringify({emailcont ,password})
                        });
                    
                        const result = await response.json(); 
                    
                        if(response.status === 200){
                          toast.success(result.message ||"Login successfull..!");
                          localStorage.setItem('userId',result.userId)
                          localStorage.setItem('userName',result.userName)
                          setFormData({
                                emailcont:'',
                                password:'',
                          });
                          setTimeout(()=>{
                            navigate('/')
                          },2000);
                          
                        }
                        else{
                          toast.error(result.message||"Invalid Credentials");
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
        <div className="row align-items-center">
            <div className="col-md-6 p-4">
                <h3 className='text-primary text-center mb-4'>
                    <FaSignInAlt className='icon-fix me-2'/>User Login
                </h3>

                <form className='card p-4 shadow' onSubmit={handleSubmit}>
                    <div className='mb-3'>
                        <input type="text" className='form-control' name='emailcont' onChange={handleChange}  value={formData.emailcont} placeholder='Enter email or mobile no.' required />
                    </div>
                    <div className='mb-3'>
                        <input type="password" className='form-control' name='password' onChange={handleChange}  value={formData.password} placeholder='Enter password' required />
                    </div>

                    <button className='btn btn-primary w-100'><FaSignInAlt className='icon-fix me-2'/> Login</button>
                    <div className='text-center p-4 w-100'>
                         Do not have an account? <Link to='/register'>Register</Link>
                    </div>
                </form>
            </div>
            <div className="col-md-6 d-flex align-items-center justify-content-center">
                <div className='text-center'>
                    <img src={login} alt="" className='img-fluid rounded-3 w-75'/>
                    
                </div>
            </div>
        </div>
    </div>
    </UserLayout>
  )
}

export default Login
