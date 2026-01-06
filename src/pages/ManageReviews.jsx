import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaDatabase, FaEye, FaListAlt, FaStar, FaTrashAlt } from 'react-icons/fa'
import { Link,useNavigate  } from 'react-router-dom'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { IoStarOutline, IoStarSharp } from 'react-icons/io5'

function ManageReviews() {
    const [reviews,setReviews] = useState([])
         const adminUser = localStorage.getItem('adminUser')
        
             const navigate = useNavigate()
            useEffect(()=>{
                if(!adminUser){
                      navigate('/admin-login');
                      return;
                  }
    
                fetch('http://127.0.0.1:8000/api/all_reviews/')
                .then(res => res.json())
                .then(data=>{
                    setReviews(data)
                })
            },[])

             const handleDelete=(id)=>{
            
                    if(window.confirm("Are you sure..?")){
                       fetch(`http://127.0.0.1:8000/api/delete_review/${id}/`,{
                        method:'DELETE',
                       })
                       .then((res)=>res.json())
                       .then(data=>{
                        toast.success(data.message)
                        setReviews(reviews.filter(r=>r.id!==id));
                       })
                       .catch(err=>console.error(err))
                    }
                    
                }
  return (
    <AdminLayout>
        <ToastContainer position='top-center' autoClose={2000}/>
        <div>
            <h3 className='text-center text-primary mb-4'>
                <FaStar className='me-2 icon-fix'/>Manage Reviews  
            </h3>

            <h5 className='text-end text-muted'>
                <FaDatabase className='me-1 icon-fix'/>Total Orders
                <span className='ms-2 badge bg-success'>{reviews.length}</span>
            </h5>

           


            <table className='table table-bordered table-hover'>
                <thead>
                    <tr>
                        <th>Sr.no</th>
                        <th>Food Item</th>
                        <th>User</th>
                        <th>Rating</th>
                        <th>Comment</th>
                        <th>Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {reviews.map((r,index)=>(

                    <tr key={r.id}>
                        <td>{index+1}</td>
                        <td>{r.food_name}</td>
                        <td>{r.user_name}</td>
                        <td>{[...Array(5)].map((_, i) =>
                            i < r.rating ? (
                            <IoStarSharp key={i} className="text-warning" />
                            ) : (
                            <IoStarOutline key={i} className="text-warning" />
                            )
                        )}</td>
                        <td>{r.comment}</td>
                        <td>{new Date(r.created_at).toLocaleString()}</td>
                        <td>
                            <button onClick={()=>handleDelete(r.id)} className='btn btn-sm btn-danger'>
                                <FaTrashAlt className='me-1 icon-fix'/>Delete
                            </button>

                        </td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>

    </AdminLayout>
  )
}

export default ManageReviews
