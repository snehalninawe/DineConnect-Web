import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import {useNavigate,useParams} from 'react-router-dom';
import { FaFileInvoice, FaMapMarkerAlt, FaReceipt, FaTimesCircle } from 'react-icons/fa';
import CancelOrderModal from '../components/CancelOrderModal';

function OrderDetails() {
    const userId = localStorage.getItem('userId')
            const [orderItems,setOrderItems] = useState([]);
            const [orderAddress,setOrderAddress] = useState(null);
            const [total,setTotal] = useState(0);
            const [showCancelModal,setShowCancelModal] = useState(false)

            const handleCloseModal = () => setShowCancelModal(false)
            const navigate = useNavigate()
            const {order_number} = useParams();
              
                  useEffect(()=>{
                    if(!userId){
                        navigate('/login');
                        return;
                    }
                        
                          fetch(`http://127.0.0.1:8000/api/orders/by_order_number/${order_number}/`)
                          .then(res => res.json())
                          .then(data=>{
                              setOrderItems(data)
                              const totalAmt = data.reduce((sum,item)=>sum+item.food.item_price*item.quantity,0);
                              setTotal(totalAmt)
                        })

                        fetch(`http://127.0.0.1:8000/api/order_address/${order_number}/`)
                          .then(res => res.json())
                          .then(data=>{
                              setOrderAddress(data)
                        })

                        
                    },[order_number]);
  return (
    <UserLayout>
        <div className='container py-5'>
          <h3 className='mb-4 text-danger'>
            <FaReceipt className='me-2 icon-fix'/> Order #{order_number} Details
          </h3>

          <div className='row'>
            <div className="col-md-8">
                {orderItems.map((item,index)=>(
                  <div key={index} className="card mb-3 shadow-lg border-0">
                  <div className="row">
                    <div className="col-md-4">
                      <img src={`http://127.0.0.1:8000/${item.food.image}`} alt='' className='img-fluid rounded-start' style={{minHeight:'200px',height:'250px',width:'100%'}}/>
                    </div>
                    <div className="col-md-8 mt-4">
                      <h5>{item.food.item_name} ({item.food.item_quantity})</h5>
                      <p>{item.food.item_description}</p>
                      <p><strong>Price: </strong>₹{item.food.item_price}</p>
                      <p><strong>Quantity: </strong>{item.quantity}</p>
                    </div>
                </div>
                </div>
                ))}
            </div>
            <div className="col-md-4">
                  {orderAddress && (
                    <div className="card p-4 mb-3 shadow-lg border-0">
                        <h5 className='fw-semibold mb-3'>
                          <FaMapMarkerAlt className='me-2 icon-fix text-danger'/>Delivery Details
                        </h5>
                        <p><strong>Date: </strong>{new Date(orderAddress.order_time).toLocaleString()}</p>
                        <p><strong>Address: </strong>{orderAddress.address}</p>
                        <p><strong>Status: </strong>{orderAddress.order_final_status || "Waiting for confirmation"}</p>
                        <p><strong>Payment Mode: </strong><span className='badge bg-info'>{orderAddress.payment_mode}</span></p>
                        <p><strong>Total: </strong>₹{total}</p>

                        <a href={`http://127.0.0.1:8000/api/invoice/${order_number}/`} target='_blank' className='btn btn-warning fw-semibold my-2'>
                          <FaFileInvoice className='me-2 icon-fix'/> Invoice
                        </a>

                        {orderAddress && (
                          <>
                            <CancelOrderModal
                              show={showCancelModal}
                              paymentMode={orderAddress.payment_mode}
                              handleClose={handleCloseModal}
                              orderNumber={order_number}
                            />

                            {(orderAddress.order_final_status === null ||
                              orderAddress.order_final_status === 'Order Confirmed' ||
                              orderAddress.order_final_status === 'Food Being Prepared' )
                               ? (
                              <a onClick={()=>setShowCancelModal(true)} className='btn btn-danger fw-semibold my-2'>
                                <FaTimesCircle className='me-2 icon-fix'/> Cancel Order
                              </a> 
                            ):(
                              <p>Order cannot be cancelled (Current Status: {orderAddress.order_final_status})</p>
                            )}
                          </>
                        )}
                    </div>
                  )}
            </div>
          </div>
        </div>
    </UserLayout>
  )
}

export default OrderDetails
