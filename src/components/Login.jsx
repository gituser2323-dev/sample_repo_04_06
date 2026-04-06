import axios from 'axios'
import React, { useState } from 'react'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'

import {jwtDecode} from 'jwt-decode'

const Login = ({setUser}) => {

    // 1
    const[useremail,setUserEmail]=useState('')
    const[userpassword,setUserPassword]=useState('')


    const nav=useNavigate()

    const SaveForm=async(e)=>{
        e.preventDefault()
        try{

            // console.log(useremail , userpassword)
           const response= await axios.post('http://127.0.0.1:3000/api/login',{useremail,userpassword},{
                withCredentials:true
            })

            // decode jwt token
            console.log(response.data.token)

            const token=response.data.token;

            // npm i jwt-decode
            // import {jwtDecode} from 'jwt-decode'

            const decoded=jwtDecode(token)
            console.log(decoded)

            // set user data in a state
            setUser(decoded)


            // stored token in a localStorage
            localStorage.setItem('token',token)


            // redirect to /dashboard route
            nav('/dashboard')



        }catch(err)
        {

            alert("Invalid Credentials")
            console.log(err.response.data)
        }
    }



    return (
        <div className="container d-flex align-items-center justify-content-center vh-100">
            <div className="card shadow p-4" style={{ width: "350px" }}>
                <h3 className="text-center mb-4">Sign In</h3>

                <form onSubmit={(e)=>SaveForm(e)}>
                    <div className="mb-3">
                        <label htmlFor="email" className="form-label">Email address</label>
                        <input
                            type="email"
                            className="form-control"
                            id="email"
                            name='useremail'
                            placeholder="Enter email"
                            value={useremail}
                            onChange={(e)=>setUserEmail(e.target.value)}
                        />
                    </div>

                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">Password</label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            name='userpassword'
                            placeholder="Enter password"
                            value={userpassword}
                            onChange={(e)=>setUserPassword(e.target.value)}
                           
                        />
                    </div>

                    <div className="mb-3 form-check">
                        <input
                            type="checkbox"
                            className="form-check-input"
                            id="remember"
                        />
                        <label className="form-check-label" htmlFor="remember">
                            Remember me
                        </label>
                    </div>

                    <button type="submit" className="btn btn-primary w-100">
                        Sign In
                    </button>
                </form>

                <div className="text-center mt-3">
                    <small>
                        Don't have an account? <NavLink to="/">Register</NavLink>
                    </small>
                </div>
            </div>
        </div>
    )
}

export default Login