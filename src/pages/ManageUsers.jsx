import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaDatabase, FaEdit, FaFileCsv, FaListAlt, FaSearch, FaTrashAlt, FaUser } from 'react-icons/fa'
import { Link,useNavigate  } from 'react-router-dom'
import {CSVLink} from 'react-csv'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function ManageUsers() {
      const [users,setUsers] = useState([])
        const [allusers,setAllUsers] = useState([])
         const adminUser = localStorage.getItem('adminUser')         
    const navigate = useNavigate()
    
        useEffect(()=>{
            if(!adminUser){
                              navigate('/admin-login');
                              return;
                          }

            fetch('http://127.0.0.1:8000/api/users/')
            .then(res => res.json())
            .then(data=>{
                setUsers(data)
                setAllUsers(data)
            })
        },[])
    
        const handleSearch=(s)=>{
            const keyword = s.toLowerCase();
            if(!keyword){
                setUsers(allusers)
            }
            else{
                const filtered = allusers.filter((u)=>
                    u.first_name.toLowerCase().includes(keyword) ||
                    u.last_name.toLowerCase().includes(keyword) ||
                    u.email.toLowerCase().includes(keyword)
            )
                setUsers(filtered)
            }
            
        }
        const handleDelete=(id)=>{
    
            if(window.confirm("Are you sure..?")){
               fetch(`http://127.0.0.1:8000/api/delete-users/${id}/`,{
                method:'DELETE',
               })
               .then((res)=>res.json())
               .then(data=>{
                toast.success(data.message)
                setUsers(users.filter(user=>user.id!==id));
               })
               .catch(err=>console.error(err))
            }
            
        }
    
  return (
    <AdminLayout>
        <ToastContainer position='top-center' autoClose={2000}/>

        <div>
            <h3 className='text-center text-primary mb-4'>
                <FaUser className='me-2 icon-fix'/>Registered Users List
            </h3>

            <h5 className='text-end text-muted'>
                <FaDatabase className='me-1 icon-fix'/>Total Users
                <span className='ms-2 badge bg-success'>{users.length}</span>
            </h5>

            <div className="mb-3 d-flex justify-content-between align-items-center">
  
                <div className="d-flex gap-2 align-items-center w-50">
                    <input
                    type="text"
                    className="form-control"
                    style={{ minWidth: '250px' }}
                    placeholder="Search name or email...."
                    onChange={(e) => handleSearch(e.target.value)}
                    />
                    <button className="btn btn-outline-secondary" type="button">
                    <FaSearch />
                    </button>
                </div>

                
                <CSVLink data={users} className="btn btn-success d-flex align-items-center gap-1" filename='users_list.csv'>
                    <FaFileCsv className="icon-fix me-2" /> Export to CSV
                </CSVLink>
            </div>


            <table className='table table-bordered table-hover'>
                <thead>
                    <tr>
                        <th>Sr.no</th>
                        <th>First name</th>
                        <th>Last name</th>
                        <th>Email</th>
                        <th>Mobile no.</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user,index)=>(

                    <tr key={user.id}>
                        <td>{index+1}</td>
                        <td>{user.first_name}</td>
                        <td>{user.last_name}</td>
                        <td>{user.email}</td>
                        <td>{user.mobile}</td>
                        
                        <td>

                            <button onClick={()=>handleDelete(user.id)} className='btn btn-sm btn-danger'>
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

export default ManageUsers
