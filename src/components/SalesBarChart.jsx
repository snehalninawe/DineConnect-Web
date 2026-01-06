import React,{useEffect,useState} from 'react'
import {BarChart,XAxis,YAxis,Tooltip,Bar,CartesianGrid,ResponsiveContainer} from 'recharts'

function SalesBarChart() {
    const [data,setData] = useState([]);
    useEffect(()=>{
                              
                fetch('http://127.0.0.1:8000/api/monthly_sales_summary/')
                .then(res => res.json())
                .then(result=>{
                    setData(result)
                })
    
            },[])
  return (
    <div className='card shadow p-3 mt-4'>
        <h5 className='text-center text-danger'>Monthly sales</h5>

        <ResponsiveContainer width='100%' height={300}>
            <BarChart data={data}>
                <CartesianGrid strokeDasharray='3 3'/>
                <XAxis dataKey='month'/>
                <YAxis/>
                <Tooltip/>
                <Bar dataKey='sales' fill='#00BFFF'/>
            </BarChart>
        </ResponsiveContainer>
      
    </div>
  )
}

export default SalesBarChart
