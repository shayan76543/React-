import React, { useState,useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'
function github() {
  const data=useLoaderData()
    // const [data,setData]=useState({})

    // useEffect(
    //     ()=>{
    //         fetch('https://api.github.com/users/hiteshchoudhary').then
    //         ((resp)=>resp.json()).then
    //         ((data)=>{setData(data)}
    //     )
    // },[])
  return (
    <div className='bg-yellow-500 text-3xl p-4 text-center'>github: {data.followers}
    {<img 
    src={data.avatar_url}
    alt="Git Picture" 
    width='200'/>}
    </div>

  )
}
export default github
export const githubInfoLoader = async()=>{
  const response =await fetch('https://api.github.com/users/hiteshchoudhary')
  return response.json()
}
