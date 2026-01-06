
import React, { useState,useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaPizzaSlice, FaPlusCircle } from "react-icons/fa";
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'


function AddFood() {
    const [categories,setCategories] = useState([])
    const [formData,setFormData] = useState({
      category :'',
      item_name :'',
      item_price :'',
      item_description :'',
      image :null,
      item_quantity :'',
      is_available :'',
    })
       
    
        useEffect(()=>{
            fetch('http://127.0.0.1:8000/api/categories/')
            .then(res => res.json())
            .then(data=>{
                setCategories(data)
                
            })
        },[]);

        const handleChange=(e)=>{
          const {name,value} = e.target;

          setFormData((prev)=>({
            ...prev,
            [name]:value,
          }))
        }

        const handleFileChange=(e)=>{
          
          setFormData((prev)=>({
            ...prev,
            image:e.target.files[0]
          }))
        }

    const handleSubmit = async(e)=>{
            e.preventDefault();
            const data = new FormData();

            data.append('category',formData.category)
            data.append('item_name',formData.item_name)
            data.append('item_description',formData.item_description)
            data.append('item_price',formData.item_price)
            data.append('item_quantity',formData.item_quantity)
            data.append('image',formData.image)
    
            try{
        
            const response = await fetch('http://127.0.0.1:8000/api/add-food-item/',{
              method:'POST',
              body:data
            });
        
            const result = await response.json(); 
        
            if(response.status === 201){
              toast.success(result.message);
              setFormData({
                  category :'',
                  item_name :'',
                  item_price :'',
                  item_description :'',
                  image :null,
                  item_quantity :'',
                  is_available :'',
              })
            }
            else{
              toast.error(result.message);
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
                        <FaPlusCircle className='me-2 icon-fix'/> Add Food Item
                    </h4>

                    <form onSubmit={handleSubmit} encType='multipart/form-data'>
                              <div className='mb-3'>
                                <label className='form-label'> Food Category</label>
                                <select className='form-select' name='category' onChange={handleChange}  value={formData.category} required>
                                    <option value="">Select Category</option>

                                    {categories.map((cat)=>(
                                        <option key={cat.id} value={cat.id}>{cat.category_name}</option>
                                    ))}
                                </select>
                              </div>

                              <div className='mb-3'>
                                <label className='form-label'> Food Item name</label>
                                <input type="text" className='form-control' name='item_name' onChange={handleChange}  value={formData.item_name} placeholder='Enter Food name' required />
                              </div>

                              <div className='mb-3'>
                                <label className='form-label'> Description</label>
                                <textarea className='form-control' name='item_description' onChange={handleChange}  value={formData.item_description} placeholder='Enter description' required />
                              </div>

                              <div className='mb-3'>
                                <label className='form-label'> Quantity</label>
                                <input type="text" className='form-control' name='item_quantity' onChange={handleChange}  value={formData.item_quantity} placeholder='eg.2 pcs/Large/half-plate' required />
                              </div>

                              <div className='mb-3'>
                                <label className='form-label'> Price(₹)</label>
                                <input type="number" className='form-control' name='item_price' onChange={handleChange} value={formData.item_price} step='.01' placeholder='Enter Price' required />
                              </div>

                              <div className='mb-3'>
                                <label className='form-label'> Image</label>
                                <input type="file" accept='image/*' className='form-control' name='image' onChange={handleFileChange}  placeholder='Enter Price' required />
                              </div>

                    
                    
                              <button type='submit' className='btn btn-primary w-100 mt-3'>
                                  <FaPlusCircle className='me-2 icon-fix'/>Add Food Item
                              </button>
                    </form>

                </div>
            </div>

            <div className='col-md-4 d-flex justify-content-center align-items-center'>
                <FaPizzaSlice style={{fontSize:'180px',color:'#e5e5e5'}}/>
            </div>
             <ToastContainer position='top-center' autoClose={2000}/>
        </div>
    </AdminLayout>
  )
}

export default AddFood
