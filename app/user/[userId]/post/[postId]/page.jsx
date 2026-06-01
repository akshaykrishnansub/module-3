import React from 'react'

const DynamicPostId = async({params}) => {
    const {userId,postId}=await params;
  return (
    <div>DynamicPostId 
        postId:{postId}
        userId:{userId}</div>
  )
}

export default DynamicPostId