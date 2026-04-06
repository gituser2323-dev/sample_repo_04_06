import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Userdata from './components/Userdata'
import Page404 from './components/Page404'
import Navbar from './components/Navbar'
import Signup from './components/Home'
import Login from './components/Login'

import Edit from './components/Edit'
import Dashboard from './components/Dashboard'
import axios from 'axios'
import ProtectedRoute from './components/ProtectedRoute'
import Unauthorized from './components/Unauthorized'


const App = () => {


  // defined user state and stored user info
  const [user, setUser] = useState('')

  const [loading, setLoading] = useState(true)
  console.log(user)


  useEffect(() => {

    const token = localStorage.getItem('token')
    if (!token) {
      setLoading(false)
      setUser(null)
      return
    }

 axios.get('http://127.0.0.1:3000/api/profile', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then((res) => {
      // console.log(res)
      setUser(res.data.user)
      setLoading(false)

    }).catch(() => {
      localStorage.removeItem('token')
      setUser(null)
    }).finally(() => {
      setLoading(false)
    })

  }, [])


  return (

    <>

      <Router>

        <Navbar />

        <Routes>
          <Route path="/" element={<Signup />}></Route>
          <Route path="/userdata" element={<Userdata />}></Route>

          {/* fall back routing */}
          <Route path="*" element={<Page404 />}></Route>


          <Route path="/edit/:id" element={<Edit />} />

          <Route path='/login' element={<Login setUser={setUser} />} />




          {/* protected Routes */}


          {/* protected Route will check user is exist or not / logged in or not / check user role /  */}
          {/* passed user,loading state, allowedRole via props */}
          <Route path='/dashboard' element={<ProtectedRoute user={user} loading={loading} allowedRole={["admin", "user"]}   ><Dashboard /></ProtectedRoute>} />



          {/* Unauthorized */}
          <Route path='/unauthorized' element={<Unauthorized />} />


        </Routes>


        {/* admin */}

      </Router>


    </>
  )
}

export default App