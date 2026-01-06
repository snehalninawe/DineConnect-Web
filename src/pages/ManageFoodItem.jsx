import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaDatabase, FaEdit, FaFileCsv, FaListAlt, FaSearch, FaTrashAlt } from 'react-icons/fa'
import { Link  } from 'react-router-dom'
import {CSVLink} from 'react-csv'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function ManageFoodItem() {
   const [foods,setFoods] = useState([])
      const [allfoods,setAllFoods] = useState([])
  
      useEffect(()=>{
          fetch('http://127.0.0.1:8000/api/foods/')
          .then(res => res.json())
          .then(data=>{
              setFoods(data)
              setAllFoods(data)
          })
      },[])
  
      const handleSearch=(s)=>{
          const keyword = s.toLowerCase();
          if(!keyword){
              setFoods(allfoods)
          }
          else{
              const filtered = allfoods.filter((c)=>c.item_name.toLowerCase().includes(keyword))
              setFoods(filtered)
          }
          
      }
      const handleDelete=(id)=>{
      
              if(window.confirm("Are you sure..?")){
                 fetch(`http://127.0.0.1:8000/api/delete-food/${id}/`,{
                  method:'DELETE',
                 })
                 .then((res)=>res.json())
                 .then(data=>{
                  toast.success(data.message)
                  setFoods(foods.filter(food=>food.id!==id));
                 })
                 .catch(err=>console.error(err))
              }
              
          }
  return (
    <AdminLayout>
            <ToastContainer position='top-center' autoClose={2000}/>
        <div>
            <h3 className='text-center text-primary mb-4'>
                <FaListAlt className='me-2 icon-fix'/>Manage Food 
            </h3>

            <h5 className='text-end text-muted'>
                <FaDatabase className='me-1 icon-fix'/>Total Food Items
                <span className='ms-2 badge bg-success'>{foods.length}</span>
            </h5>

            <div className="mb-3 d-flex justify-content-between align-items-center">
  
                <div className="d-flex gap-2 align-items-center w-50">
                    <input
                    type="text"
                    className="form-control"
                    style={{ minWidth: '250px' }}
                    placeholder="Search food...."
                    onChange={(e) => handleSearch(e.target.value)}
                    />
                    <button className="btn btn-outline-secondary" type="button">
                    <FaSearch />
                    </button>
                </div>

                
                <CSVLink data={foods} className="btn btn-success d-flex align-items-center gap-1" filename='food_list.csv'>
                    <FaFileCsv className="icon-fix me-2" /> Export to CSV
                </CSVLink>
            </div>


            <table className='table table-bordered table-hover'>
                <thead>
                    <tr>
                        <th>Sr.no</th>
                        <th>Category name</th>
                        <th>Food name</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {foods.map((food,index)=>(

                    <tr key={food.id}>
                        <td>{index+1}</td>
                        <td>{food.category_name}</td>
                        <td>{food.item_name}</td>
                        <td>
                            <Link to={`/edit-food/${food.id}`} className='btn btn-sm btn-primary me-2'>
                                <FaEdit className='me-1 icon-fix'/>Edit
                            </Link>

                            <button onClick={()=>handleDelete(food.id)} className='btn btn-sm btn-danger'>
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

export default ManageFoodItem
