import React, { useEffect } from 'react'

const About = () => {
  useEffect(()=>{
    const fetchUsers=async()=>{
      const res=await fetch('https://jsonplaceholder.typicode.com/users')
      const data=await res.json();
      setUsers(data);
    }
    fetchUsers()
    },[])
  return (
    <div>
      <h1>useEFFect example</h1>
    </div>
  )
}

export default About
