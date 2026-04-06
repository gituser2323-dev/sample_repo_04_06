import React, { useState } from "react";
import axios from 'axios'
import { useNavigate,NavLink } from "react-router-dom";


const Signup = () => {

    // state

    const [data, setData] = useState({ username: "", useremail: "", userpassword: "" })

    const nav = useNavigate()



    const dataHandler = (e) => {
        setData({ ...data, [e.target.name]: e.target.value })
    }

    const SaveForm = async (e) => {

        e.preventDefault()

        try {
            console.log(data)
            await axios.post('http://127.0.0.1:3000/api/users', data)
            alert("Form is Successfully Submitted,,,")

            nav('/userdata')


            setData({ username: "", useremail: "", userpassword: "" })


        } catch (err) {
            console.log("Internal Server Error")
        }
    }

    return (
        <div className="container w-50 mt-5 fw-bold">
            <div className="card shadow p-4">
                <h3 className="text-center mb-4">User Signup</h3>

                <form onSubmit={(e) => SaveForm(e)}>

                    {/* Username */}
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            name="username"
                            className="form-control"
                            placeholder="Enter your name"
                            value={data.username}
                            onChange={(e) => dataHandler(e)}
                            required
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="useremail"
                            className="form-control"
                            value={data.useremail}
                            onChange={(e) => dataHandler(e)}
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="userpassword"
                            className="form-control"
                            value={data.userpassword}
                            onChange={(e) => dataHandler(e)}
                            placeholder="Enter password"
                            required
                        />
                    </div>

                    {/* Submit Button */}
                    <div className="d-grid">
                        <button type="submit" className="btn btn-primary">
                            Sign Up
                        </button>
                    </div>


                    <div className="text-center mt-3">
                        <small>
                           Already have an account? <NavLink to="/login">Login</NavLink>
                        </small>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Signup;