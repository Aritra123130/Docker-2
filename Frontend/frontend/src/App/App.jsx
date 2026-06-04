import { useState,useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [users,setUsers] = useState([])
  useEffect(()=>{
     axios.get('/api/users')
    .then ((res)=>{
      setUsers(res.data.users)
    })
  },[])

  return (
    <>
    <h1>Users</h1>

    {
      users.map((user)=>(
        <div key={user.id}>
          <p>{user.name}</p>
        </div>
      ))
    }
    </>
  )
}

export default App
