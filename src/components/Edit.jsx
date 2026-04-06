import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'


const Edit = () => {

    const { id } = useParams()

    const [user, setUser] = useState([])

    const nav=useNavigate()

    const fetchUser = async () => {
        try {
            const result = await axios.get(`http://127.0.0.1:3000/api/user/${id}`)
            console.log(result)
            setUser(result.data.data)

        } catch (err) {

        }

    }

    useEffect(() => {
        fetchUser()

    }, [])



    const datahandler = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
    }



    const updateForm = async (e) => {
        e.preventDefault()
        try {
            await axios.put(`http://127.0.0.1:3000/api/user/${id}`,user)
            alert("User Updated Succesfully,,,,,")
            nav('/userdata')

        } catch (err) {

            console.log("Something went wrong",err)
        }
    }

    return (
        <>
            <div className="container w-50 mt-5 fw-bold">
                <div className="card shadow p-4">
                    <h3 className="text-center mb-4">Update User</h3>

                    <form onSubmit={(e) => updateForm(e)}>

                        {/* Username */}
                        <div className="mb-3">
                            <label className="form-label">Update Username</label>
                            <input
                                type="text"
                                name="username"
                                className="form-control"
                                placeholder="Enter your name"
                                value={user.username}
                                onChange={(e) => datahandler(e)}

                                required
                            />
                        </div>

                        {/* Email */}
                        <div className="mb-3">
                            <label className="form-label">Update Email</label>
                            <input
                                type="email"
                                name="useremail"
                                className="form-control"
                                value={user.useremail}
                                onChange={(e) => datahandler(e)}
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
                                value={user.userpassword}
                                onChange={(e) => datahandler(e)}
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

                    </form>
                </div>
            </div>

        </>
    )
}

export default Edit