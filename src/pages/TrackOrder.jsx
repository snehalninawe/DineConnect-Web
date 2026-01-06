import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import '../styles/track.css'
import { useParams } from 'react-router-dom';
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaCheck, FaMapMarkerAlt, FaReceipt, FaStream, FaTruck } from 'react-icons/fa';

function TrackOrder() {
    const [orderNumber,setOrderNumber] = useState('');
    const [trackingOrder,setTrackingOrder] = useState([])

    const {paramOrderNumber} = useParams()

    useEffect(()=>{
              if(paramOrderNumber){
                 setOrderNumber(paramOrderNumber)
                 handleTrack(paramOrderNumber)
              } 
            },[paramOrderNumber])

            const handleTrack = async (orderNum) =>{
                try {
                            const response = await fetch(`http://127.0.0.1:8000/api/track_order/${orderNum}/`)
                             if(response.ok){
                                    const data = await response.json();
                                    setTrackingOrder(data)
                                   
                                }
                             else{
                                    toast.error("Order not found")
                                  }
                    } catch (error) {
                             toast.error("Something went wrong")
                            }
                        
            }

            const getBadge = (status) =>{
              switch(status.toLowerCase()){
                case 'order confirmed': return 'bg-info';
                case 'food being prepared': return 'bg-warning';
                case 'food pickup': return 'bg-primary';
                case 'food delivered': return 'bg-success';
                case 'order cancelled': return 'bg-danger';
                default: return 'bg-dark';
              }
            }
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
            <div className='container mt-4'>
                <h2 className='mt-4 text-center text-secondary'><FaMapMarkerAlt className='icon-fix me-2'/>Track Order</h2>
                <div className='input-group mb-3 shadow-sm'>
                    <span className='input-group-text bg-white'>
                        <FaReceipt className='text-muted'/>
                    </span>
                    <input 
                        type="text" 
                        className='form-control' 
                        placeholder='Enter Order Number'
                        value={orderNumber}
                        onChange={(e)=>setOrderNumber(e.target.value)} />
                </div>

                <button onClick={()=>handleTrack(orderNumber)} className='btn btn-primary mb-4'>
                    <FaTruck className='icon-fix me-2'/>Track 
                </button>

                {trackingOrder.length > 0 && (
                  
                  <div className='card p-4 shadow-sm rounded-4 border-0'>
                    <h5 className='mb-4 text-primary'>
                      <FaStream className='icon-fix me-2'/>Order Status Timeline
                    </h5>

                    <div className='d-flex justify-content-between mb-5 px-2 position-relative'>
                      <div className='timeline-line'></div>
                      {trackingOrder.map((entry,index)=>(
                        <div key={index} className='timeline-step text-center flex-fill'>
                          <div className={`icons ${getBadge(entry.status)} mx-auto mb-2`}>
                            <FaCheck className='text-white'/>
                          </div>
                          <small className='fw-bold d-block'>{entry.status}</small>
                          <small className='text-muted'>{new Date(entry.status_date).toLocaleDateString()}</small>
                        </div>
                        
                      ))}
                    </div>
{/* <h6 className='mt-2'>Cancel Order 👇</h6>
                          {order_cancelled_by_user && (
                            <span className={`${getBadge(entry.status)} ms-2`}>Cancelled by user</span>
                          )} */}
                    
                  </div>
                )}


            </div>
    </UserLayout>
  )
}

export default TrackOrder
