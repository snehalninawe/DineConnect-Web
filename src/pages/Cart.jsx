import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import {useNavigate} from 'react-router-dom';
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaMinus, FaPlus, FaShoppingCart, FaTrash } from 'react-icons/fa';
import { useCart } from '../context/CartContext';

function Cart() {
    const userId = localStorage.getItem('userId')
    const [cartItems,setCartItems] = useState([]);
    const [grandTotal,setGrandTotal] = useState(0);
    const navigate = useNavigate()
    const {setCartCount} = useCart()
      
          useEffect(()=>{
            if(!userId){
                navigate('/login');
                return;
            }
                
                  fetch(`http://127.0.0.1:8000/api/cart/${userId}/`)
                  .then(res => res.json())
                  .then(data=>{
                      setCartItems(data)
                      const total = data.reduce((sum,item)=>sum+item.food.item_price*item.quantity,0);
                      setGrandTotal(total)
                })
                
            },[userId]);

            const updateQuantity=async(orderId,newQty)=>{
              if(newQty<1) return;

              try{
                                              
                              const response = await fetch('http://127.0.0.1:8000/api/cart/update_quantity/',{
                              method:'PUT',
                              headers:{"Content-Type":'application/json'},
                              body:JSON.stringify({
                                orderId:orderId,
                                quantity:newQty
                              })
                            });
                                              
                            
                                              
                            if(response.status === 200){
                              const updated=await fetch(`http://127.0.0.1:8000/api/cart/${userId}/`) 
                              const data = await updated.json();  
                              
                              setCartItems(data)
                              const total = data.reduce((sum,item)=>sum+item.food.item_price*item.quantity,0);
                              setGrandTotal(total)
                              setCartCount(data.length)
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

            const deletCartItem=async(orderId)=>{
              const confirmDelete = window.confirm("Are you sure ?")
              if(!confirmDelete) return;

              try{
                                              
                              const response = await fetch(`http://127.0.0.1:8000/api/cart/delete/${orderId}/`,{
                              method:'DELETE',
                              
                            });
                                              
                            
                                              
                            if(response.status === 200){
                              const updated=await fetch(`http://127.0.0.1:8000/api/cart/${userId}/`) 
                              const data = await updated.json();  
                              
                              setCartItems(data)
                              const total = data.reduce((sum,item)=>sum+item.food.item_price*item.quantity,0);
                              setGrandTotal(total)
                              setCartCount(data.length)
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
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
        <div className='container py-5'>
          <h2 className='mb-4 text-center'>
            <FaShoppingCart className='me-2 icon-fix'/>Your Cart
          </h2>

          {cartItems.length===0?(
            <p className='text-center text-muted'>Your Cart is empty..!☹️</p>
          ):(
              <>
                <div className='row'>
                  {cartItems.map((item)=>(
                    <div className='col-md-6 mb-4'>
                      <div className='card shadow-sm'>
                          <div className="row">
                            <div className="col-md-4">
                                <img src={`http://127.0.0.1:8000/${item.food.image}`} alt='' className='img-fluid rounded-start' style={{minHeight:'200px'}}/>
                            </div>
                            <div className="col-md-8">
                              <div className="card-body">
                                <h5 className='card-title'>{item.food.item_name}</h5>
                                 <p className='card-text text-muted small'>{item.food.item_description}</p>
                                 <p className='text-success fw-bold'>₹{item.food.item_price}</p>

                                 <div className='d-flex align-items-center mb-2'>
                                  <button className='btn btn-outline-secondary btn-sm me-2' disabled={item.quantity<=1} onClick={()=>updateQuantity(item.id,item.quantity-1)}>
                                    <FaMinus/>
                                  </button>
                                  <span className='fw-bold px-2'>{item.quantity}</span>
                                  <button className='btn btn-outline-secondary btn-sm ms-2' onClick={()=>updateQuantity(item.id,item.quantity+1)}>
                                    <FaPlus/>
                                  </button>
                                 </div>

                                 <button className='btn btn-outline-danger btn-sm px-3' onClick={()=>deletCartItem(item.id)}>
                                    <FaTrash className='me-2 icon-fix'/> Remove
                                 </button>

                              </div>
                            </div>
                          </div>
                      </div>

                    </div>
                  ))}
                </div>

                <div className='card p-4 mt-4 shadow-sm'>
                    <h4 className='text-end'>
                      Total: ₹ {grandTotal.toFixed(2)}
                    </h4>

                    <div className='text-end'>
                        <button className='btn btn-primary mt-3 px-4 py-2' onClick={()=>navigate('/payment')}>
                            <FaShoppingCart className='me-2 icon-fix'/>Proceed to Payment
                        </button>
                    </div>
                </div>
              </>
          )}
        </div>
    </UserLayout>
  )
}

export default Cart
