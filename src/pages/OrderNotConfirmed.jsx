import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { FaDatabase, FaEye, FaListAlt } from 'react-icons/fa'
import { Link,useNavigate  } from 'react-router-dom'


function OrderNotConfirmed() {
     const [orders,setOrders] = useState([])
     const adminUser = localStorage.getItem('adminUser')
    
         const navigate = useNavigate()
        useEffect(()=>{
            if(!adminUser){
                  navigate('/admin-login');
                  return;
              }

            fetch('http://127.0.0.1:8000/api/orders-not-confirmed/')
            .then(res => res.json())
            .then(data=>{
                setOrders(data)
            })
        },[])
    
       
  return (
    <AdminLayout>

        <div>
            <h3 className='text-center text-primary mb-4'>
                <FaListAlt className='me-2 icon-fix'/>Details of Order Not Confirmed 
            </h3>

            <h5 className='text-end text-muted'>
                <FaDatabase className='me-1 icon-fix'/>Total Not Confirmed Orders
                <span className='ms-2 badge bg-success'>{orders.length}</span>
            </h5>

           


            <table className='table table-bordered table-hover'>
                <thead>
                    <tr>
                        <th>Sr.no</th>
                        <th>Order Number</th>
                        <th>Order Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {orders.map((order,index)=>(

                    <tr key={order.id}>
                        <td>{index+1}</td>
                        <td>{order.order_number}</td>
                        <td>{new Date(order.order_time).toLocaleString()}</td>
                        <td>
                            <a href={`/admin-view-order-detail/${order.order_number}`} className='btn btn-sm btn-warning fw-semibold me-2'>
                                <FaEye className='me-1 icon-fix'/>View Details
                            </a>

                        </td>
                    </tr>
                    ))}
                </tbody>
            </table>
        </div>

    </AdminLayout>
  )
}

export default OrderNotConfirmed
