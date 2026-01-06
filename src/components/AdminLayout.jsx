import React, { useEffect, useState } from 'react'
import AdminSidebar from './AdminSidebar'
import AdminHeader from './AdminHeader'
import '../styles/admin.css'

function AdminLayout({children}) {

  const [sidebarOpen,setSidebarOpen] = useState(true);
  const [newOrders,setNewOrders] = useState(0)

  useEffect(()=>{
                                
                  fetch('http://127.0.0.1:8000/api/dashboard_metrics/')
                  .then(res => res.json())
                  .then(result=>{
                      setNewOrders(result.new_orders)
                  })
      
              },[])

  useEffect(()=>{
    const handleSize = () =>{
      if(window.innerWidth<768){
        setSidebarOpen(false);
      }
      else{
        setSidebarOpen(true)
      }
    }
    handleSize();
    window.addEventListener('resize',handleSize);
    return ()=> window.removeEventListener('resize',handleSize);

  },[]);

  const toggleSidebar=()=>setSidebarOpen(prev=>!prev);
  return (
    <div className='d-flex'>
      {sidebarOpen && <AdminSidebar/>}
      <div id='page-content-wrapper' className={`w-100 ${sidebarOpen?'width-sidebar':'full-width'}`}>
        <AdminHeader toggleSidebar={toggleSidebar} sidebarOpen={sidebarOpen} newOrders={newOrders}/>

        <div className='container-fluid mt-4'>
            {children}
        </div>
      </div>
      
    </div>
  )
}

export default AdminLayout
