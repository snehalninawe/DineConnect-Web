import React,{useEffect,useState} from 'react'
import {BarChart,XAxis,YAxis,Tooltip,Bar,CartesianGrid,ResponsiveContainer} from 'recharts'

function WeeklySalesChart() {
    const [data,setData] = useState([]);
        useEffect(()=>{
                                  
                    fetch('http://127.0.0.1:8000/api/weekly_sales_summary/')
                    .then(res => res.json())
                    .then(result=>{
                        setData(result)
                    })
        
                },[])
  return (
    <div className='card shadow p-3 mt-4'>
            <h5 className='text-center text-danger'>Weekly sales</h5>
    
            <ResponsiveContainer width='100%' height={300}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray='3 3'/>
                    <XAxis dataKey='week'/>
                    <YAxis/>
                    <Tooltip/>
                    <Bar dataKey='sales' fill='#198754'/>
                </BarChart>
            </ResponsiveContainer>
          
    </div>
  )
}

export default WeeklySalesChart
