import React, { useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaPlusCircle } from "react-icons/fa";
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaUtensils } from "react-icons/fa6";

function AddCategory() {

    const [categoryName,setCategoryName] = useState('');

    const handleSubmit = async(e)=>{
        e.preventDefault();

        try{
    
        const response = await fetch('http://127.0.0.1:8000/api/add-category/',{
          method:'POST',
          headers:{"Content-Type":'application/json'},
          body:JSON.stringify({category_name:categoryName})
        });
    
        const data = await response.json(); 
    
        if(response.status === 201){
          toast.success(data.message);
        }
        else{
          toast.error("Something went wrong")
        }
    }
    catch (error) {
        console.error(error);
        toast.error('error connecting to server')
    }
      }
  return (
    <AdminLayout>

        <div className='row'>
            <div className='col-md-8'>
                <div className='p-4 shadow-sm rounded'>
                    <h4 className='mb-4'>
                        <FaPlusCircle className='me-2'/> Add Category
                    </h4>

                    <form onSubmit={handleSubmit}>
                              <div className='mb-3'>
                                <label className='form-label'>Category Name</label>
                                <input type="text" className='form-control' onChange={(e)=>setCategoryName(e.target.value)} value={categoryName} placeholder='Enter category name' required />
                              </div>
                    
                    
                              <button type='submit' className='btn btn-primary w-100 mt-3'>
                                  <FaPlusCircle className='me-2'/>Add Category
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

export default AddCategory;
