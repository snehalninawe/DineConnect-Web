import React, { useState,useEffect } from 'react'
import UserLayout from '../components/UserLayout'
import {useNavigate} from 'react-router-dom';
import {toast,ToastContainer} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { FaCheckCircle, FaCreditCard } from 'react-icons/fa';

function PaymentPage() {

        const userId = localStorage.getItem('userId')
        const [paymentMode,setPaymentMode] = useState('');
        const [address,setAddress] = useState('');
        const [cardDetails,setCardDetails] = useState({
            cardNumber:'',
            expiry:'',
            cvv:'',
        });
        const navigate = useNavigate()

        const handlePlaceOrder = async ()=>{
            

            if(paymentMode === 'online'){
                const {cardNumber,expiry,cvv} = cardDetails;

                if(!cardNumber || !expiry || !cvv){
                toast.error("Please fill the card details")
                return;
                }
            }

                try{
                                                
                                const response = await fetch('http://127.0.0.1:8000/api/place_order/',{
                                    method:'POST',
                                    headers:{"Content-Type":'application/json'},
                                    body:JSON.stringify({
                                    userId:userId,
                                    address:address,
                                    paymentMode:paymentMode,
                                    cardNumber : paymentMode==='online'?cardDetails.cardNumber:" ",
                                    expiry : paymentMode==='online'?cardDetails.expiry:" ",
                                    cvv : paymentMode==='online'?cardDetails.cvv:" ",
                                    })
                              });
                                                
                              const result = await response.json(); 
                                                
                              if(response.status === 201){
                                toast.success(result.message);  
                                setTimeout(()=>{
                                  navigate('/my-orders')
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
  return (
    <UserLayout>
      <ToastContainer position='top-center' autoClose={2000}/>
        <div className='container py-5'>
            <h3 className='text-center mb-4 p-3 bg-primary text-light rounded'>
                <FaCreditCard className='me-2 icon-fix'/> Checkout and Payment
            </h3>

            <div className='card p-4 shadow-sm'>
                <div className="mb-3">
                    <label className='form-label fw-semibold'>Delivery Address</label>
                    <textarea className='form-control border-primary-subtle' required rows='3' placeholder='Enter your address' value={address} onChange={(e)=>setAddress(e.target.value)}></textarea>
                </div>


                <label className='form-label fw-semibold mt-3'>Payment Mode</label>
                <div className="form-check mb-3">     
                    <input className='form-check-input' 
                      type='radio' 
                      required
                      name='paymentMode' 
                      value='cod'
                      checked = {paymentMode === 'cod'}
                     onChange={()=>setPaymentMode('cod')}/>

                     <label className='form-check-label'>Cash on Delivery</label>
                </div>

                <div className="form-check mb-3">     
                    <input className='form-check-input' 
                      type='radio' 
                      required
                      name='paymentMode' 
                      value='online'
                      checked = {paymentMode === 'online'}
                     onChange={()=>setPaymentMode('online')}/>

                     <label className='form-check-label'>Online Payment</label>
                </div>

                {paymentMode==='online' && (
                  <div className='row mt-3'>
                    <div className='col-md-6'>
                      <label className='form-label'>Card Number</label>
                      <input className='form-control' 
                        type='text' 
                        placeholder='eg:123456789'
                        value={cardDetails.cardNumber}
                        onChange={(e)=>setCardDetails({...cardDetails,cardNumber:e.target.value})}/>
                    </div>

                    <div className='col-md-3'>
                      <label className='form-label'>Expiry Date</label>
                      <input className='form-control' 
                        type='text' 
                        placeholder='mm/yy'
                        value={cardDetails.expiry}
                        onChange={(e)=>setCardDetails({...cardDetails,expiry:e.target.value})}/>
                    </div>

                    <div className='col-md-3'>
                      <label className='form-label'>CVV</label>
                      <input className='form-control' 
                        type='password' 
                        placeholder='eg:123'
                        value={cardDetails.cvv}
                        onChange={(e)=>setCardDetails({...cardDetails,cvv:e.target.value})}/>
                    </div>
                  </div>
                )}

                <button className='btn btn-success mt-4 w-100 p-2' onClick={handlePlaceOrder}>
                  <FaCheckCircle className='me-2 icon-fix'/> Confirm and Place Order
                </button>
            </div>
        </div>
    </UserLayout>
  )
}

export default PaymentPage
