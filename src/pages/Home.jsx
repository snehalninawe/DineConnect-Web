import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import food1 from '../assets/food1.webp'
import '../styles/home.css'
import { Link } from 'react-router-dom';
import { FaHeart, FaShoppingBasket, FaTimesCircle } from 'react-icons/fa'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaRegHeart } from "react-icons/fa";
import { useWishlist } from '../context/WishlistContext';
import { IoStarOutline, IoStarSharp } from 'react-icons/io5';

function Home() {

  const [foods,setFoods] = useState([]);
  const [wishlist,setWishlist] = useState([]);
  const {wishlistCount,setWishlistCount} = useWishlist()
  const [rating,setRating] = useState({});
  const [hovered,setHovered] = useState(null);
  const userId = localStorage.getItem('userId')
  
      useEffect(()=>{
            
              fetch(`http://127.0.0.1:8000/api/random_foods`)
              .then(res => res.json())
              .then(data=>{
                  setFoods(data)
            })
            
        },[])

         useEffect(()=>{
          if(userId){
             fetch(`http://127.0.0.1:8000/api/wishlist/${userId}/`)
              .then(res => res.json())
              .then(data=>{
                const wishlistIds = data.map(item =>item.food_id)
                setWishlist(wishlistIds)
            })
          } 
        },[userId])

        useEffect(()=>{
            
             const fetchAllRatings = async () =>{
              const allRatings = {}
              for (let food of foods){
                const res = await fetch(`http://127.0.0.1:8000/api/food_rating_summary/${food.id}/`)
                const data = await res.json()
                allRatings[food.id] = data
              }
              setRating(allRatings)
             }
             if(foods.length>0){
              fetchAllRatings()
             }
            
        },[foods])

        const toggleWishlist = async (foodId) =>{
          if(!userId){
            toast.info("Please log in to use wishlist")
            return;
          }

          const isWishlisted = wishlist.includes(foodId)
          const endpoint = isWishlisted ? 'remove' : 'add'

          try {
            const response = await fetch(`http://127.0.0.1:8000/api/wishlist/${endpoint}/`,{
              method:'POST',
                              headers:{"Content-Type":'application/json'},
                              body:JSON.stringify({
                                user_id:userId,
                                food_id:foodId,
                              })

                             
            })
             if(response.ok){
                                setWishlist(prev=>isWishlisted ? prev.filter(id=>id!==foodId) : [...prev,foodId])

                                const updatedCount = await fetch(`http://127.0.0.1:8000/api/wishlist/${userId}`)
                                const wishlistData = await updatedCount.json();
                                setWishlistCount(wishlistData.length)
                                toast.success(isWishlisted ? "Removed from wishlist" : "Added to wishlist")
                              }
             else{
                    toast.error("Failed to update wishlist")
                  }
          } catch (error) {
             toast.error("Something went wrong")
          }
        }
          
            
             
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
      <section className='py-5 hero text-center' style={{backgroundImage:`url(${food1})`}}>
        <div style={{backgroundColor:'rgba(0,0,0,0.5)',padding:'40px 20px',borderRadius:'10px'}}>
          <h1 className='display-4'>Quick & Hot Food, Delivered to You</h1>
          <p className='lead'>Craving something tasty? Let's get it to your door.!</p>

          <form method='GET' action="/search" className='d-flex mt-3' style={{maxWidth:'600px',margin:'0 auto'}}>
            <input type="text" name='q' placeholder='I would like to eat...!' className='form-control'
            style={{borderTopRightRadius:0,borderBottomRightRadius:0}}/>
            <button className='btn btn-warning px-4'style={{borderTopLeftRadius:0,borderBottomLeftRadius:0}}>Search</button>
          </form>
        </div>
      </section>

      <section className='py-5'>
        <div className="container">
          <h2 className='text-center mb-4'>Most Loved Dishes..!</h2>

           <div className='row mt-4'>
                {foods.length ===0?
                (
                <p className='text-center'>
                    No Food Item Found..!!☹️
                </p>)
                :
                ( 
                foods.map((food)=>(
                <div className='col-md-4 mb-4'>
                    <div className="card hovereffect">
                        <div className='position-relative'>
                          <img src={`http://127.0.0.1:8000/${food.image}`} alt="" className='card-img-top' style={{height:'180px'}}/>
                          {wishlist.includes(food.id)?<FaHeart className='position-absolute heart top-0 end-0 m-2 text-danger' 
                          style={{
                              cursor:'pointer',
                              background:'white',
                              fontSize:'28px',
                              padding:'5px',
                              borderRadius:'50%',
                          }}
                          onClick={() => toggleWishlist(food.id)}
/>
                          :
                          <FaRegHeart className='position-absolute heart top-0 end-0 m-2 text-danger' 
                          style={{
                              cursor:'pointer',
                              background:'white',
                              fontSize:'28px',
                              padding:'5px',
                              borderRadius:'50%',
                          }}
                          onClick={() => toggleWishlist(food.id)}
/>
                        }
                        </div>

                        <div className='card-body'>
                            <h5 className='card-title'>
                                <Link to={`/food/${food.id}`}>{food.item_name}</Link>
                            </h5>
                            <p className='card-text text-muted'>{food.item_description?.slice(0,50)}...</p>


                            {rating[food.id] && (
                              <div className='mb-2 rating-summary-wrapper position-relative' 
                                onMouseEnter = {()=>setHovered(food.id)}
                                onMouseLeave = {()=>setHovered(null)}
>
                                
                                <div>
                                  <span className='text-warning'>
                                    {Array(Math.round(rating[food.id].average)).fill().map((_,i)=>(
                                      <IoStarSharp /> 
                                    ))}

                                    {Array(5 - Math.round(rating[food.id].average)).fill().map((_,i)=>(
                                      <IoStarOutline/> 
                                    ))}
                                  </span>

                                  <small className='text-muted ms-2'>
                                    {rating[food.id].average} ({rating[food.id].total_review} ratings)
                                  </small>
                                </div>

                                {hovered === food.id && rating[food.id].breakdown && (
                                  <div className='hover-popup p-3 border shadow rounded position-absolute bg-white'
                                  style={{bottom:'100%',width:'100%',marginBottom:'10px',zIndex:'1000'}}>

                                    {[5,4,3,2,1].map((star)=>{
                                      const count = rating[food.id].breakdown[star] || 0;
                                      const percentage = rating[food.id].breakdown[star] ? 
                                      (count/rating[food.id].breakdown[star]*100) : 0;

                                      return(
                                        <div key={star} className='mb-1 d-flex align-items-center'>
                                            <small className='me-2' style={{width:50}}>{star} star</small>
                                            <div className='progress flex-grow-1'>
                                              <div className="progress-bar bg-warning"
                                              style={{width:`${percentage}%`}}>
                                              </div>
                                            </div>

                                            <small className='ms-2'>{count}</small>
                                        </div>
                                      )
                                    })}

                                  </div>
                                )}
                              </div>
                            )}

                            <div className='d-flex justify-content-between align-items-center'>
                                <span className='fw-bold'>₹{food.item_price}</span>

                                {food.is_available?
                                (<Link to={`/food/${food.id}`} className='btn btn-outline-primary btn-sm'><FaShoppingBasket className='icon-fix me-1'/> Order Now</Link>)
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
      </section>

      <section className='py-5 bg-dark text-white'>
        <div className='container text-center'>
          <h2>Ordering In 3 Steps</h2>
          <div className='row mt-4'>
              <div className="col-md-4">
                <h4>1. Pick a dish you love</h4>
                <p>Explores hundreds of mouth-watering options and choose what you crave..!</p>
              </div>

              <div className="col-md-4">
                <h4>2. Share your location</h4>
                <p>Tell us where you are,and we'll handle the rest</p>
              </div>

              <div className="col-md-4">
                <h4>3. Enjoy the doorstep delivery</h4>
                <p>Relax while your meal arrives fast and fresh - pay when it's delivered!</p>
              </div>
          </div>

          <p>Pay easily with Cash On Delivery - hassle-free!</p>
        </div>
      </section>

      <section className='py-5 bg-warning text-dark text-center'>
            <h4>Ready to satisfy your hunger?</h4>
            <Link to='' className='btn btn-dark btn-lg'>
              Browse Full Menu
            </Link>
      </section>


    </UserLayout>
  )
}

export default Home
