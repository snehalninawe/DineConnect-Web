import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { useParams,useNavigate  } from 'react-router-dom'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaPenSquare, FaSave, FaUtensils } from 'react-icons/fa'

function EditCategory() {
    const[categoryName,setCategoryName] = useState('');
    const {id} = useParams() 
    const adminUser = localStorage.getItem('adminUser')
                
    const navigate = useNavigate()
                    useEffect(()=>{
                        if(!adminUser){
                              navigate('/admin-login');
                              return;
                          }

                          fetch(`http://127.0.0.1:8000/api/category_detail/${id}/`)
                            
                            .then(res => res.json())
                            .then(data=>
                               setCategoryName(data.category_name))
                            .catch(err=>console.error(err))

                    },[id])

                    const handleUpdate=(e)=>{
                        e.preventDefault();
                           fetch(`http://127.0.0.1:8000/api/category_detail/${id}/`,{
                            method:'PUT',
                            headers:{"Content-Type":'application/json'},
                            body:JSON.stringify({category_name:categoryName})
                          })
                            .then(res => res.json())
                            .then(data=>{
                               toast.success(data.message);
                               setTimeout(()=>{
                                    navigate('/manage-category')
                                },2000);
                            })
                            .catch(err=>console.error(err))
                            
                        }
  return (
     <AdminLayout>

        <div className='row'>
            <div className='col-md-8'>
                <div className='p-4 shadow-sm rounded'>
                    <h4 className='mb-4'>
                        <FaPenSquare className='me-2'/> Edit Food Category
                    </h4>

                    <form onSubmit={handleUpdate}>
                              <div className='mb-3'>
                                <label className='form-label'>Category Name</label>
                                <input type="text" className='form-control' onChange={(e)=>setCategoryName(e.target.value)} value={categoryName} placeholder='Enter category name' required />
                              </div>
                    
                    
                              <button type='submit' className='btn btn-primary w-100 mt-3'>
                                  <FaSave className='me-2'/>Update Category
                              </button>
                    </form>

                </div>
            </div>

            <div className='col-md-4 d-flex justify-content-center align-items-center'>
                <FaUtensils style={{fontSize:'180px',color:'#e5e5e5'}}/>
            </div>
             <ToastContainer position='top-center' autoClose={2000}/>
        </div>
    </AdminLayout>
  )
}

export default EditCategory
