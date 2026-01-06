import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import {Link, useNavigate} from 'react-router-dom';
import { FaBoxOpen, FaInfoCircle, FaMapMarkedAlt } from 'react-icons/fa';



function MyOrders() {

    const userId = localStorage.getItem('userId')
        const [orders,setOrders] = useState([]);
        const navigate = useNavigate()
          
              useEffect(()=>{
                if(!userId){
                    navigate('/login');
                    return;
                }
                    
                      fetch(`http://127.0.0.1:8000/api/orders/${userId}/`)
                      .then(res => res.json())
                      .then(data=>{
                          setOrders(data)
                    })
                    
                },[userId]);

                const getStatusBagde = (status) =>{
                    const statusLower = status.toLowerCase();
                    if(statusLower.includes('delivered')) return 'success'
                    if(statusLower.includes('prepared')) return 'warning'
                    if(statusLower.includes('confirmed')) return 'info'
                    if(statusLower.includes('pickup')) return 'primary'
                    if(statusLower.includes('cancelled')) return 'danger'
                    return 'secondary';
              }
            
  return (
   <UserLayout>
        <div className='container py-5'>
            <h2 className='mb-4 text-center bg-warning text-light p-3 fw-bold rounded'><FaBoxOpen className='me-3 icon-fix'/>My Orders</h2>

            {orders.length === 0?(
                <p>Orders are not placed yet..!</p>
            ):(
                orders.map((order,index)=>(
                    <div class='card mb-4 shadow-sm' key={index}>
                        <div class='card-body d-flex align-items-center flex-wrap'>
                            <div className='me-2'>
                                <FaBoxOpen className='me-2 icon-fix text-warning' size={40}/>
                            </div>

                            <div className='flex-grow-1'>
                                <h5 className='mb-1'>
                                    <Link>Order #{order.order_number}</Link>
                                </h5>

                                <p className='text-muted mb-1'>
                                    <strong>Date: </strong> {new Date(order.order_time).toLocaleString()}
                                </p>
                                <span className={`badge bg-${getStatusBagde(order.order_final_status)}`}>Status: {order.order_final_status}</span>
                            </div>
                            <div className='mt-3 mt-md-0'>
                                <Link to={`/track-order/${order.order_number}`} className='btn btn-outline-secondary btn-sm me-2'>
                                    <FaMapMarkedAlt className='icon-fix me-2'/>Track
                                </Link>
                                <Link className='btn btn-outline-primary btn-sm me-2' to={`/order-details/${order.order_number}`}>
                                    <FaInfoCircle className='icon-fix me-2'/>View Details
                                </Link>
                            </div>
                        </div>
                    </div>
                ))
                
            )}
        </div>
    </UserLayout>
  )
}

export default MyOrders
