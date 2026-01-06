import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaDatabase, FaEdit, FaFileCsv, FaListAlt, FaSearch, FaTrashAlt } from 'react-icons/fa'
import { Link  } from 'react-router-dom'
import {CSVLink} from 'react-csv'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

function ManageCategory() {

    const [categories,setCategories] = useState([])
    const [allcategories,setAllCategories] = useState([])

    const [currentPage,setCurrentPage] = useState(1)
     const categoriesPerPage = 9;



    useEffect(()=>{
        fetch('http://127.0.0.1:8000/api/categories/')
        .then(res => res.json())
        .then(data=>{
            setCategories(data)
            setAllCategories(data)
        })
    },[])

    const handleSearch=(s)=>{
        const keyword = s.toLowerCase();
        if(!keyword){
            setCategories(allcategories)
        }
        else{
            const filtered = allcategories.filter((c)=>c.category_name.toLowerCase().includes(keyword))
            setCategories(filtered)
        }
        
    }
    const handleDelete=(id)=>{

        if(window.confirm("Are you sure..?")){
           fetch(`http://127.0.0.1:8000/api/category_detail/${id}/`,{
            method:'DELETE',
           })
           .then((res)=>res.json())
           .then(data=>{
            toast.success(data.message)
            setCategories(categories.filter(cat=>cat.id!==id));
           })
           .catch(err=>console.error(err))
        }

        
    }
    //Pagination Logic
            const indexOfLastCategory = currentPage*categoriesPerPage;
            const indexOfFirstCategory = indexOfLastCategory-categoriesPerPage

            const currentCategories = categories.slice(indexOfFirstCategory,indexOfLastCategory);
            const totalPages = Math.ceil(categories.length/categoriesPerPage)

            const handlePageChange = (page) =>setCurrentPage(page)


  return (
    <AdminLayout>
        <ToastContainer position='top-center' autoClose={2000}/>

        <div>
            <h3 className='text-center text-primary mb-4'>
                <FaListAlt className='me-2 icon-fix'/>Manage Category 
            </h3>

            <h5 className='text-end text-muted'>
                <FaDatabase className='me-1 icon-fix'/>Total Categories
                <span className='ms-2 badge bg-success'>{categories.length}</span>
            </h5>

            <div className="mb-3 d-flex justify-content-between align-items-center">
  
                <div className="d-flex gap-2 align-items-center w-50">
                    <input
                    type="text"
                    className="form-control"
                    style={{ minWidth: '250px' }}
                    placeholder="Search category...."
                    onChange={(e) => handleSearch(e.target.value)}
                    />
                    <button className="btn btn-outline-secondary" type="button">
                    <FaSearch />
                    </button>
                </div>

                
                <CSVLink data={categories} className="btn btn-success d-flex align-items-center gap-1" filename='category_list.csv'>
                    <FaFileCsv className="icon-fix me-2" /> Export to CSV
                </CSVLink>
            </div>


            <table className='table table-bordered table-hover'>
                <thead>
                    <tr>
                        <th>Sr.no</th>
                        <th>Category name</th>
                        <th>Creation date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {currentCategories.map((cat,index)=>(

                    <tr key={cat.id}>
                        <td>{indexOfFirstCategory + index + 1}</td>
                        <td>{cat.category_name}</td>
                        <td>{new Date(cat.creation_date).toLocaleString()}</td>
                        <td>
                            <Link to={`/edit-category/${cat.id}`} className='btn btn-sm btn-primary me-2'>
                                <FaEdit className='me-1 icon-fix'/>Edit
                            </Link>

                            <button onClick={()=>handleDelete(cat.id)} className='btn btn-sm btn-danger'>
                                <FaTrashAlt className='me-1 icon-fix'/>Delete
                            </button>
                        </td>
                    </tr>
                    ))}
                </tbody>
            </table>

            <div className='mt-3 d-flex justify-content-center'>
                <nav>
                    <ul className='pagination'>
                        {Array.from({length:totalPages},(_,i)=>i+1).map((page)=>(
                            <li key={page} className={`page-item ${page === currentPage ? 'active':''}`}>
                                <button onClick={()=>handlePageChange(page)} className='page-link'>
                                    {page}
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>

    </AdminLayout>
  )
}

export default ManageCategory
