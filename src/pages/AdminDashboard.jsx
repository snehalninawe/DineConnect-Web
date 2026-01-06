import React, { useEffect, useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import { Link,useNavigate  } from 'react-router-dom'
import { FaCalendar, FaCalendarAlt, FaCalendarWeek, FaCartPlus, FaCheckCircle, FaCoins, FaConciergeBell, FaHeart, FaList, FaMotorcycle, FaShoppingCart, FaStar, FaTimesCircle, FaTruck, FaUser, FaUsers, FaUtensils } from 'react-icons/fa'
import '../styles/AdminDashboard.css'
import SalesBarChart from '../components/SalesBarChart'
import TopProducts from '../components/TopProducts'
import WeeklySalesChart from '../components/WeeklySalesChart'
import WeeklyUserChart from '../components/WeeklyUserChart'

function AdminDashboard() {
  const adminUser = localStorage.getItem('adminUser')         
    const navigate = useNavigate()
    const [metrics,setMetrics] = useState({
      total_orders:0,
      new_orders:0,
      confirmed_orders:0,
      food_preparing:0,
      food_pickup:0,
      food_delivered:0,
      cancelled_orders:0,
      total_users:0,
      total_categories:0,
      today_sales:0,
      week_sales:0,
      month_sales:0,
      year_sales:0,
      total_reviews:0,
      total_wishlists:0

    })
    
        useEffect(()=>{
            if(!adminUser){
                              navigate('/admin-login');
                              return;
                          }

                          
            fetch('http://127.0.0.1:8000/api/dashboard_metrics/')
            .then(res => res.json())
            .then(data=>{
                setMetrics(data)
            })

        },[])

        const cardData = [
          {title:'Total Orders',key:'total_orders',color:'primary',icon:<FaShoppingCart/>},
          {title:'New Orders',key:'new_orders',color:'secondary',icon:<FaCartPlus/>},
          {title:'Confirmed Orders',key:'confirmed_orders',color:'info',icon:<FaCheckCircle/>},
          {title:'Food Being Prepared',key:'food_preparing',color:'warning',icon:<FaUtensils/>},
          {title:'Food Pickup',key:'food_pickup',color:'danger',icon:<FaMotorcycle/>},
          {title:'Food Delivered',key:'food_delivered',color:'success',icon:<FaTruck/>},
          {title:'Cancelled Orders',key:'cancelled_orders',color:'danger',icon:<FaTimesCircle/>},
          {title:'Total Users',key:'total_users',color:'dark',icon:<FaUsers/>},
          {title:"Today's Sales",key:'today_sales',color:'info',icon:<FaCoins/>},
          {title:"Weekly Sales",key:'week_sales',color:'secondary',icon:<FaCalendarWeek/>},
          {title:"Monthly Sales",key:'month_sales',color:'primary',icon:<FaCalendarAlt/>},
          {title:"Yearly Sales",key:'year_sales',color:'info',icon:<FaCalendar/>},
          {title:"Total Categories",key:'total_categories',color:'warning',icon:<FaList/>},
          {title:"Total Wishlists",key:'total_wishlists',color:'secondary',icon:<FaHeart/>},
          {title:"Total Reviews",key:'total_reviews',color:'success',icon:<FaStar/>},
        ]
  return (
     <AdminLayout>

        <div className='row g-3'>
          {cardData.map((item,i)=>(
            <div className='col-md-3' key={i}>
              <div className={`card text-white card-hover bg-${item.color}`}>
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <h5 className='card-title'>{item.title}</h5>
                    <h2>
                        {
                          item.title.includes('Sales')
                            ? `₹ ${metrics[item.key]}`
                            : metrics[item.key]
                        }
                    </h2>

                  </div>
                  <div className="w-10 h-10 icon-size">
                    {item.icon}
                  </div>

                </div>
              </div>
            </div>
          ))}

          <div className='col-md-3'>
              <div className="card text-black bg-light d-flex justify-content-between align-items-center p-2">
                  <FaConciergeBell className='mb-2 text-danger' size={35}/>
                  <p className='text-center fw-bold mb-0'>DineConnect <br/><span className='text-danger'>System</span></p>
              </div>
            </div>

        </div>

        <div className="row">
          <div className="col-md-6">
            <SalesBarChart/>
          </div>

          <div className="col-md-6">
            <TopProducts/>
          </div>

        </div>

        <div className="row">
          <div className="col-md-6">
            <WeeklySalesChart/>
          </div>

          <div className="col-md-6">
            <WeeklyUserChart/>
          </div>
        </div>
    </AdminLayout>
  )
}

export default AdminDashboard;
