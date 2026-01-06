import React, { useState } from 'react'
import admin from '../assets/admin.jpg' 
import { Link } from 'react-router-dom'
import { FaCalendar, FaChevronDown, FaChevronUp, FaList, FaThLarge } from "react-icons/fa";
import { FaUsers } from "react-icons/fa";
import { IoSearchSharp } from "react-icons/io5";
import { MdReviews } from "react-icons/md";
import { FaEdit } from "react-icons/fa";

function AdminSidebar() {

  const [openMenu,setOpenMenu] = useState({
    category:false,
    food:false,
    orders:false
  })

  const toggleMenu = (menu)=>{
    setOpenMenu((prev)=>({...prev,[menu]:!prev[menu]}))
  }
  return (
    <div className='bg-dark text-white sidebar'>
      <div className='text-center p-3 border-bottom'>
        <img src={admin} alt="" width='70' className='img-fluid rounded-circle mb-2'/>
        <h6 className='mb-0'>Admin</h6>
      </div>

      <div className='list-group list-group-flush'> 
        <Link to='/admin-dashboard' className='list-group-item list-group-item-action bg-dark text-white border-0'>
            <FaThLarge className="me-2 icon-fix"/>Dashboard
        </Link>

        <div className='list-group list-group-flush'> 
        <Link to='/manage-user' className='list-group-item list-group-item-action bg-dark text-white'>
            <FaUsers className="me-2 icon-fix"/>Registered Users
        </Link>
      </div>

      <button onClick={()=>toggleMenu('category')} className='list-group-item list-group-item-action bg-dark text-white border-0'>
        <FaEdit className="me-2 icon-fix"/>Food Category {openMenu.category?<FaChevronUp/>:<FaChevronDown/>}
      </button>

      {openMenu.category && (
      <div className='ps-4'>
        <Link to='/add-category' className='list-group-item list-group-item-action bg-dark text-white border-0'>
            Add Category
        </Link>
        <Link to='/manage-category' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Manage Category
        </Link>
      </div>
      )}

      <button onClick={()=>toggleMenu('food')} className='list-group-item list-group-item-action bg-dark text-white border-0'>
        <FaEdit className="me-2 icon-fix"/>Food Item {openMenu.food?<FaChevronUp/>:<FaChevronDown/>}
      </button>

      {openMenu.food && (
      <div className='ps-4'>
        <Link to='/add-food' className='list-group-item list-group-item-action bg-dark text-white border-0'>
            Add Food Item
        </Link>
        <Link to='/manage-food' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Manage Food Item
        </Link>
      </div>
      )}

      <button onClick={()=>toggleMenu('orders')} className='list-group-item list-group-item-action bg-dark text-white border-0'>
        <FaList className="me-2 icon-fix"/>Orders {openMenu.orders?<FaChevronUp/>:<FaChevronDown/>}
      </button>

      {openMenu.orders && (
      <div className='ps-4'>
        <Link to='/order-not-confirmed' className='list-group-item list-group-item-action bg-dark text-white border-0'>
            Not Confirmed
        </Link>
        <Link to='/orders-confirmed' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Confirmed
        </Link>
        <Link to='/food_being_prepared' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Being Prepared
        </Link>
        <Link to='/food_pickup' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Food Pickup
        </Link>
        <Link to='/food_delivered' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Delivered
        </Link>
        <Link to='/order_cancelled' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           Cancelled
        </Link>
        <Link to='/all_orders' className='list-group-item list-group-item-action bg-dark text-white border-0'>
           All Orders
        </Link>
      </div>
      )}

       <div className='list-group list-group-flush'> 
        <Link to='/order_report' className='list-group-item list-group-item-action bg-dark text-white'>
            <FaCalendar className="me-2 icon-fix"/>Between Dates Reports
        </Link>
      </div>

       <div className='list-group list-group-flush'> 
        <Link to='/search-orders' className='list-group-item list-group-item-action bg-dark text-white'>
            <IoSearchSharp className="me-2 icon-fix"/>Search
        </Link>
      </div>

       <div className='list-group list-group-flush'> 
        <Link to='/manage-reviews' className='list-group-item list-group-item-action bg-dark text-white'>
            <MdReviews className="me-2 icon-fix"/>Manage reviews
        </Link>
      </div>
      </div>

       
    </div>
  )
}

export default AdminSidebar
