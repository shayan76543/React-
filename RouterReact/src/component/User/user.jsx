import React from 'react'
import { useParams } from 'react-router-dom'

function user() {
    const {userID}=useParams()
  return (
    <div className='bg-gray-800 text-3xl flex justify-center p-4'>user:{userID}</div>
  )
}
  
export default user