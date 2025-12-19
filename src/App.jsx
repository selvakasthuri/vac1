import React from 'react'
import User from './components/User'
import Form from './hooks/Form'
import State from './hooks/State'

const App = () => {
  return (
    <div>
      <h1>App</h1>
      <User name="Selvasj" age={18}/>
      <Form/>
      <State/>
    </div>
  )
}

export default App
