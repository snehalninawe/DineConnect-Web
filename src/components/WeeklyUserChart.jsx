import React,{useEffect,useState} from 'react'
import {LineChart,XAxis,YAxis,Tooltip,CartesianGrid,ResponsiveContainer, Line} from 'recharts'

function WeeklyUserChart() {
    const [data,setData] = useState([]);
        useEffect(()=>{
                                  
                    fetch('http://127.0.0.1:8000/api/weekly_users_registration/')
                    .then(res => res.json())
                    .then(result=>{
                        setData(result)
                    })
        
                },[])
  return (
    <div className='card shadow p-3 mt-4'>
            <h5 className='text-center text-danger'>Weekly User Registration</h5>
    
            <ResponsiveContainer width='100%' height={300}>
                <LineChart data={data}>
                    <CartesianGrid strokeDasharray='3 3'/>
                    <XAxis dataKey='week'/>
                    <YAxis/>
                    <Tooltip/>
                    <Line dataKey='new_users' fill='#00BFFF'/>
                </LineChart>
            </ResponsiveContainer>
          
        </div>
  )
}

export default WeeklyUserChart
