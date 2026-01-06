import React, { useState } from 'react'

function CancelOrderModal({show,handleClose,paymentMode,orderNumber}) {
    const [remark,setRemark] = useState('')
    const [message,setMessage] = useState('')
    const [error,setError] = useState('')

    const handleSubmit = async () =>{
        if(!remark.trim()) {
            setError("Please provide reason for cancellation")
        }

        try {
                                    const response = await fetch(`http://127.0.0.1:8000/api/cancel_order/${orderNumber}/`,{
                                         method:'POST',
                                         headers:{"Content-Type":'application/json'},
                                         body:JSON.stringify({
                                            remark
                                        })
                                    })
                                    const data = await response.json();
                                     if(response.ok){
                                            let msg = data.message;
                                            if(paymentMode === 'online'){
                                                msg += '\n Your amount will be refunded within 2 days'
                                            }
                                            setMessage(msg)
                                            setRemark('')
                                            setError('')
                                           
                                        }
                                     else{
                                            setError(data.error || "Failed to cancel order")
                                          }
                            } catch (err) {
                                     setError("Something went wrong")
                                    }
    }
  return (
    <div className={`modal fade ${show ? 'show d-block' : ''}`} tabindex="-1">
        <div className="modal-dialog">
            <div className="modal-content">
            <div className="modal-header">
                <h5 className="modal-title">Cancel Order #{orderNumber}</h5>
                <button type="button" className="btn-close" onClick={handleClose}></button>
            </div>
            <div className="modal-body">
                {message ? (
                    <div className='alert alert-success'>{message}</div>
                ):(
                    <>
                        <label>Reason for cancellation</label>
                        <textarea className='form-control' rows='4' value={remark} onChange={(e)=>setRemark(e.target.value)} placeholder='Enter reason..'>
                        </textarea>

                         {error && <div className='text-danger mt-2'>{error}</div>}

                        
                    </>
                )}
            </div>
            <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={handleClose}>Close</button>
                <button type="button" className="btn btn-danger" onClick={handleSubmit}>Cancel Order</button>
            </div>
            </div>
        </div>
    </div>
  )
}

export default CancelOrderModal
