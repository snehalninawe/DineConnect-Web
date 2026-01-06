import React, { useEffect, useState } from 'react'
import { FaHome, FaPlus, FaSignInAlt, FaTruck, FaUserPlus, FaUserShield, FaUtensils,FaCartArrowDown,FaHeart, FaUser, FaUserCircle, FaSignOutAlt  } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/layout.css'
import { IoSettings } from "react-icons/io5";
import { BsFillBoxFill } from "react-icons/bs";
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useLocation } from 'react-router-dom';

function UserLayout({children}) {

  const [isLoggedIn,setIsLoggedIn] = useState(false)
  const [userName,setUserName] = useState("")
  const {cartCount,setCartCount} = useCart()
  const {wishlistCount,setWishlistCount} = useWishlist()

  const location = useLocation();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId")
  const name = localStorage.getItem("userName")

  const fetchCartCount = async ()=>{
    if(userId){
      const res = await fetch(`http://127.0.0.1:8000/api/cart/${userId}`)
      const data = await res.json();
      setCartCount(data.length)
    }
  }

  const fetchWishlistCount = async ()=>{
    if(userId){
      const res = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`)
      const data = await res.json();
      setWishlistCount(data.length)
    }
  }

  useEffect(()=>{
    if(userId){
      setIsLoggedIn(true)
      setUserName(name)
      fetchCartCount()
      fetchWishlistCount()
    }
  },[userId])

  const handleLogout=()=>{
    localStorage.removeItem("userId")
    localStorage.removeItem("userName")
    setIsLoggedIn(false)
    setCartCount(0)
    setWishlistCount(0)
    navigate('/login')
  }
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary shadow">
              <div className="container">
                <Link className="navbar-brand fw-bold" href="#"><FaUtensils className='me-2 icon-fix'/>DineConnect</Link>
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                  <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                  <ul className="navbar-nav ms-auto ">
                    <li className="nav-item mx-1">
                      <Link className={`nav-link ${location.pathname === '/' ? 'active-nav-link':''}`} to="/"><FaHome className='me-2 icon-fix'/>Home</Link>
                    </li>
                    <li className="nav-item mx-1">
                      <Link className={`nav-link ${location.pathname === '/food-menu' ? 'active-nav-link':''}`} to="/food-menu"><FaUtensils className='me-2 icon-fix'/>Menu</Link>
                    </li>
                    <li className="nav-item mx-1">
                      <Link className={`nav-link ${location.pathname === '/track' ? 'active-nav-link':''}`} to="/track"><FaTruck className='me-2 icon-fix'/>Track</Link>
                    </li>

                    {!isLoggedIn?(
                        <>
                        <li className="nav-item mx-1">
                          <Link className={`nav-link ${location.pathname === '/register' ? 'active-nav-link':''}`} to="/register"><FaUserPlus className='me-2 icon-fix'/>Register</Link>
                        </li>
                        <li className="nav-item mx-1">
                          <Link className={`nav-link ${location.pathname === '/login' ? 'active-nav-link':''}`} to="/login"><FaSignInAlt className='me-2 icon-fix'/>Login</Link>
                        </li>
                        <li className="nav-item mx-1">
                          <Link className={`nav-link ${location.pathname === '/admin-login' ? 'active-nav-link':''}`} to="/admin-login"><FaUserShield className='me-2 icon-fix'/>Admin Login</Link>
                        </li>
                        </>
                    ):(<>
                      <li className="nav-item mx-1">
                          <Link className={`nav-link ${location.pathname === '/my-orders' ? 'active-nav-link':''}`} to="/my-orders"><BsFillBoxFill className='me-2 icon-fix'/>My Orders</Link>
                      </li>
                      <li className="nav-item mx-1">
                          <Link className={`nav-link ${location.pathname === '/cart' ? 'active-nav-link':''}`} to="/cart"><FaCartArrowDown className='me-2 icon-fix'/>
                          Cart 
                          {cartCount>0 && (
                            <span>({cartCount})</span>
                          )}
                        </Link>
                      </li>
                      <li className="nav-item mx-1">
                          <Link className={`nav-link ${location.pathname === '/wishlist' ? 'active-nav-link':''}`} to="/wishlist"><FaHeart  className='me-2 icon-fix'/>
                          Wishlist
                          {wishlistCount>0 && (
                            <span>({wishlistCount})</span>
                          )}
                          
                          </Link>
                      </li>

                      <li class="nav-item dropdown">
                        <a class='nav-link dropdown-toggle text-capitalize' href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                          <FaUserCircle className='me-2 icon-fix'/>{userName}
                        </a>
                        <ul class="dropdown-menu">
                          <li><Link class={`dropdown-item ${location.pathname === '/profile' ? 'dropdown-active':''}`} to="/profile"><FaUser className='me-2 icon-fix'/>Profile</Link></li>
                          <li><Link class={`dropdown-item ${location.pathname === '/changepassword' ? 'dropdown-active':''}`} to="/changepassword"><IoSettings className='me-2 icon-fix'/>Settings</Link></li>
                          <li><hr class="dropdown-divider"/></li>
                          <li><button class="dropdown-item" onClick={handleLogout}><FaSignOutAlt className='me-2 icon-fix'/>Logout</button></li>
                        </ul>
                      </li>
                    </>)}
                    
                  </ul>
                </div>
              </div>
            </nav>

            <div>{children}</div>
      
            <footer className='text-center py-3 mt-5'>
              <div className="container">
                <p>&copy; 2025 Food Ordering System. All Rights Reseverd</p>
              </div>
            </footer>
    </div>
  )
}

export default UserLayout
