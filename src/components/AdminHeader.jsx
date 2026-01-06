import React from 'react'
import { FaBell, FaChevronRight, FaSignInAlt, FaSignOutAlt, FaUtensils } from "react-icons/fa";
import { FaBars, FaChevronLeft } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';

function AdminHeader({toggleSidebar,sidebarOpen,newOrders}) {

  const navigate = useNavigate();

  const handleLogout=()=>{
    localStorage.removeItem('adminUser');
    navigate('/admin-login')
    
  }
  return (
    <nav className='navbar navbar-expand-lg navbar-light bg-white border-bottom px-3 shadow-sm'>

      <button className='btn btn-outline-dark me-3 icon-fix' onClick={toggleSidebar}>
        {sidebarOpen?<FaChevronLeft/>:<FaChevronRight/>}
      </button>

      <span className='navbar-brand fw-semibold'><FaUtensils className='me-2'/>DineConnect</span>
      <button className="navbar-toggler border-0 ms-auto">
        <FaBars />
    </button>

    <div className='collapse navbar-collapse'>
      <ul className='navbar-nav ms-auto align-item-center gap-3'>
        <li className='nav-item'>

          <button className='btn btn-outline-secondary' onClick={()=>{navigate('/order-not-confirmed')}} title='View New Orders'>
            <FaBell/>
            <span className='top-0 badge bg-warning position-absolute'>{newOrders}</span>
          </button>

        </li>

        <li className='nav-item'>
          <button className='btn btn-outline-danger' onClick={handleLogout}>
            <FaSignOutAlt className='me-1'/> Logout
          </button>
        </li>
      </ul>
    </div>
    </nav>
  )
}

export default AdminHeader
