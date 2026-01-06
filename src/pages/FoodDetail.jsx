import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import { Link ,useParams,useNavigate} from 'react-router-dom';
import { FaCartPlus, FaEdit, FaPaperPlane, FaPen, FaStar, FaTimesCircle, FaTrashAlt } from 'react-icons/fa';
import  Zoom  from 'react-medium-image-zoom';
import 'react-medium-image-zoom/dist/styles.css'
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { IoStarOutline,IoStarSharp  } from "react-icons/io5";
function FoodDetail() {
    const userId = localStorage.getItem('userId')
    const [food,setFood] = useState(null);
    const {id} = useParams()
    const [reviews,setReviews] = useState([])
    const [rating,setRating] = useState(0)
    const [comment,setComment] = useState('')
    const [hoveredRating,setHoveredRating] = useState(0)
    const [editId,setEditId] = useState(null)
    const navigate = useNavigate()
      
          useEffect(()=>{
                
                  fetch(`http://127.0.0.1:8000/api/food/${id}/`)
                  .then(res => res.json())
                  .then(data=>{
                      setFood(data)
                })

                fetch(`http://127.0.0.1:8000/api/reviews/${id}/`)
                  .then(res => res.json())
                  .then(data=>{
                      setReviews(data)
                })
                
            },[id]);

            const handleAddToCart = async()=>{
              if(!userId){
                navigate('/login')
              }             
                
             
              try{
                                
                const response = await fetch('http://127.0.0.1:8000/api/add-cart/',{
                method:'POST',
                headers:{"Content-Type":'application/json'},
                body:JSON.stringify({
                  userId:userId,
                  foodId:food.id
                })
              });
                                
              const result = await response.json(); 
                                
              if(response.status === 200){
                toast.success(result.message ||"Item added to cart..!");  
                setTimeout(()=>{
                  navigate('/cart')
                },2000);               
              }
              else{
                toast.error(result.message||"Something went wrong");
              }
            }
            catch (error) {
              console.error(error);
              toast.error('error connecting to server')
            }
          }

          const handleReviewSubmit = async()=>{
              if(!userId){
                toast.warning("Please login first to submit review")
                navigate('/login')
                return
              }
              if(rating<1 || rating>5){
                toast.error("Please select the rating from 1 to 5")
              }             
                const payload = {
                  user_id : userId,
                  food : id,
                  rating,
                  comment
                }

                const url = editId ? `http://127.0.0.1:8000/api/review_edit/${editId}/` : `http://127.0.0.1:8000/api/review/add/${id}/`;
                const method = editId?"PUT":"POST";
             
              try{
                                
                const response = await fetch(url,{
                method,
                headers:{"Content-Type":'application/json'},
                body:JSON.stringify(payload)
              });
                                
              
              if(response.ok){
                toast.success(editId ? "Review Updated" : "Review Submitted");  
                setComment('');
                setRating(0)
                setEditId(null)   
                const updatedReviews=await fetch(`http://127.0.0.1:8000/api/reviews/${id}/`).then(res=>res.json())  
                setReviews(updatedReviews)         
              }
              else{
                toast.error("Something went wrong");
              }
            }
            catch (error) {
              console.error(error);
              toast.error('error connecting to server')
            }
          }

          const fetchReviews = async () =>{
            const res = await fetch(`http://127.0.0.1:8000/api/reviews/${id}/`);
            const data = await res.json()
            setReviews(data)
          }

          const handleDeleteReview = async (id) =>{
            const confirmDelete = window.confirm("Are you sure ?")
            if(!confirmDelete) return;
            const res = await fetch(`http://127.0.0.1:8000/api/review_edit/${id}/`,{
              method:"DELETE",
            });
            if(res.ok){
              toast.success("Review deleted");
              fetchReviews();
            }
             else{
                toast.error("Failed to delete");
              }
            }

              const renderStars = (count, clickable = false) => {
                  const stars = [];
                  for (let i = 1; i <= 5; i++) {IoStarSharp
                     const isFilled = i <= (hoveredRating || count);
                     const StarIcon = isFilled ? IoStarSharp : IoStarOutline ;
                    stars.push(
                      <StarIcon
                        key={i}
                        style={{ cursor: clickable ? "pointer" : "default", fontSize: "20px", marginRight: "4px" ,color: "#ffc107", }}
                        onClick={clickable ? () => setRating(i) : undefined}
                        onMouseOver={clickable ? () => setHoveredRating(i) : undefined}
                        onMouseLeave={clickable ? () => setHoveredRating(0) : undefined}
                      />
                    );
                  }
                  return stars;
                };


              const handleEditReview = (rev) =>{
                  setRating(rev.rating)
                  setComment(rev.comment)
                  setEditId(rev.id)
              }
            
            if(!food) return <div>Loading...</div>
          
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
    <div className='container py-5'>
        <div className="row">
          <div className="col-md-5 text-center">
            <Zoom>
            <img src={`http://127.0.0.1:8000/${food.image}`} alt='' style={{width:'100%',maxHeight:'300px'}}/>
            </Zoom>
          </div>

          <div className="col-md-7 ">
            <h2>{food.item_name}</h2>
            <p className='text-muted'>{food.item_description}</p>
            <p><strong>Category: </strong>{food.category_name}</p>
            <h4>₹{food.item_price}</h4>
            <p className='mt-3'>Shipping: <strong>Free</strong></p>
            {food.is_available?
                                            (<button className='btn btn-warning btn-lg mt-3 px-4' onClick={handleAddToCart}><FaCartPlus className='icon-fix me-1'/> Add To Cart</button>)
                                            :
                                            (
                                                <div title='This food item is not available right now'>
                                                    <button to='#' className='btn btn-outline-secondary btn-sm'><FaTimesCircle className='icon-fix me-1'/> Currently Unavailable</button>
                                                </div>
                                            )
            }
          </div>
        </div>

        <hr />
        <div className='mt-5'>
            <h4>Customer Reviews</h4>
            {reviews.length===0?(<p className='text-muted fst-italic'>No Reviews yet</p>):
            (
              reviews.map((rev)=>(
                <div key={rev.id} className='border-bottom mb-3 pb-2'>
                    <div className='d-flex justify-content-between'>
                      <div>
                        <strong>{rev.user_name}</strong> <span className='ms-2'>{renderStars(rev.rating)}</span>
                      </div>
                      {rev.user_id === parseInt(userId) && (
                        <div className='text-end'>
                          <FaEdit className='text-primary me-2' style={{cursor:'pointer',fontSize:'20px'}} title='Edit' onClick={()=>handleEditReview(rev)}/>
                          <FaTrashAlt className='text-danger me-2' style={{cursor:'pointer',fontSize:'20px'}} title='Delete' onClick={()=>handleDeleteReview(rev.id)}/>
                        </div>
                        
                      )}
                    </div>

                    <div>
                      <p className='mb-1'>{rev.comment}</p>
                      <p className='text-muted'>{new Date(rev.created_at).toLocaleString()}</p>
                    </div>
                </div>
              ))
            )}
        </div>

        <div className='mt-5'>
            <h5 className='me-1'><FaPen className='me-2 icon-fix'/>Write a Review</h5>

            <div className='mb-3'>
              <label className='form-label'>Your Rating</label>
              <div>{renderStars(rating,true)}</div>
            </div>

            <div className='mb-3'>
              <textarea className='form-control' placeholder='Write a review...'
              rows={3}
              value={comment}
              onChange={(e)=>setComment(e.target.value)}></textarea>
            </div>

            <button className='btn btn-success' onClick={handleReviewSubmit}>
              <FaPaperPlane className='icon-fix me-1'/> Submit Review
            </button>
        </div>
    </div>
    </UserLayout>
  )
          }


export default FoodDetail
