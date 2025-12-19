import React, { useState } from 'react'

const Form = () => {
    const[form,setForm]=useState({
    name:"",
    email:"",
    age:"",
})
const handleChange=(e)=>{
    setForm(
        {
            ...Form,
            [e.target.name]:e.target.value
        })
}
const handleSubmit=(e)=>{
    e.preventDefault()
    console.log(form);
}
  return (
    <div>
      <h1>Form</h1>
      <form onSubmit={handleSubmit}></form>
      <label htmlfor="name">Name:</label>
      <input type="text" name="name"value={form.name}onChange={handleChange}/>
      <label htmlfor="email">Email:</label>
      <input type="email" name="email"value={form.email}onChange={handleChange}/>
      <label htmlfor="age">Age:</label>
      <input type="age" name="Agw"value={form.age}onChange={handleChange}/>
      <button>Submit</button>
    </div>
  )
}

export default Form
