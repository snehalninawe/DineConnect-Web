import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import '../styles/home.css'
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingBasket, FaTimesCircle } from 'react-icons/fa'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaRegHeart } from "react-icons/fa";
import { useWishlist } from '../context/WishlistContext';

function WishList() {
      const [wishlist,setWishlist] = useState([]);
      const {wishlistCount,setWishlistCount} = useWishlist()
      const userId = localStorage.getItem('userId')

      const fetchWishlistCount = async ()=>{
        if(userId){
        const res = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`)
        const data = await res.json();
        setWishlist(data)
        setWishlistCount(data.length)
        }
  }

   const removeFromWishlist = async (foodId) =>{
            
            try {
              const response = await fetch(`http://127.0.0.1:8000/api/wishlist/remove/`,{
                method:'POST',
                                headers:{"Content-Type":'application/json'},
                                body:JSON.stringify({
                                  user_id:userId,
                                  food_id:foodId,
                                })
  
                               
              })
               if(response.ok){
                                 
  
                                  const updatedCount = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`)
                                  const wishlistData = await updatedCount.json();
                                  setWishlistCount(wishlistData.length)
                                  toast.success("Removed from wishlist")
                                  fetchWishlistCount()
                                }
               else{
                      toast.error("Failed to update wishlist")
                    }
            } catch (error) {
               toast.error("Something went wrong")
            }
          }

           useEffect(()=>{
                    fetchWishlistCount()
                  },[userId])
          
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
    <div className='container py-5'>
        <h2 className='mb-4 text-center text-danger'>My WishList ❤️</h2>
        <div className='row mt-4'>
                        {wishlist.length ===0?
                        (
                        <p className='text-center mt-5'>
                            No Food Item in Wishlist..!!☹️
                        </p>)
                        :
                        ( 
                        wishlist.map((item)=>(
                        <div className='col-md-4 mb-4'>
                            <div className="card hovereffect">
                                <div className='position-relative'>
                                  <img src={`http://127.0.0.1:8000/${item.image}`} alt="" className='card-img-top' style={{height:'180px'}}/>
                                  <FaHeart className='position-absolute heart top-0 end-0 m-2 text-danger' 
                                  style={{
                                      cursor:'pointer',
                                      background:'white',
                                      fontSize:'28px',
                                      padding:'5px',
                                      borderRadius:'50%',
                                  }}
                                  onClick={() => removeFromWishlist(item.food_id)}/>
                                </div>
        
                                <div className='card-body'>
                                    <h5 className='card-title'>
                                        <Link to={`/food/${item.food_id}`}>{item.item_name}</Link>
                                    </h5>
                                    <p className='card-text text-muted'>{item.item_description?.slice(0,50)}...</p>
        
                                    <div className='d-flex justify-content-between align-items-center'>
                                        <span className='fw-bold'>₹{item.item_price}</span>
        
                                        {item.is_available?
                                        (<Link to={`/food/${item.food_id}`} className='btn btn-outline-primary btn-sm'><FaShoppingBasket className='icon-fix me-1'/> Order Now</Link>)
                                        :
                                        (
                                            <div title='This food item is not available right now'>
                                                <button to='#' className='btn btn-outline-secondary btn-sm'><FaTimesCircle className='icon-fix me-1'/> Currently Unavailable</button>
                                            </div>
                                        )
                                        }
                                        
                                    </div>
                                </div>
                            </div>
                        </div>
                        ))
                    )}
                       
                    </div>
    </div>
    </UserLayout>
  )
}

export default WishList
