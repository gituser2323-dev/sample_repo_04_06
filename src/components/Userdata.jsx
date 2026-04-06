import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate ,NavLink} from "react-router-dom";


const Userdata = () => {

    const [data, setData] = useState([])

    const nav=useNavigate()


    const fetchData = async () => {

        try {
            const result = await axios.get('http://127.0.0.1:3000/api/users')
            // setData(result.data)

            console.log(result.data.data)
            setData(result.data.data)


        } catch (err) {

            console.log("Something went Wrong", err)

        }

    }

    useEffect(() => {
        fetchData()
    }, [])


    console.log(data)



    const DeleteUser=async(id)=>{
        try{

            const result=data.filter(val=>val._id!==id)
            setData(result)

            await axios.delete(`http://127.0.0.1:3000/api/user/${id}`)
            alert("Deleted User Succesfully......")

            nav('/userdata')
            

        }catch(err)
        {
            console.log("Something went wrong")
        }
    }

    return (
        <div className="container mt-5">
            <h3 className="text-center mb-4">User Data</h3>

            <table className="table table-bordered table-striped text-center">
                <thead className="table-dark">
                    <tr>
                        <th>#</th>
                        <th>Username</th>
                        <th>Email</th>
                        <th>Password</th>
                        <th>ROle</th>
                        <th>Action</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((val, index) => {
                        return (
                            <>
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{val.username}</td>
                                    <td>{val.useremail}</td>
                                    <td>{val.userpassword}</td>
                                    <td>{val.role}</td>
                                    <td><button  onClick={()=>{if(window.confirm('Are You Sure ?'))DeleteUser(val._id)}}>Delete</button></td>
                                    <td><button><NavLink to={`/edit/${val._id}`}>Edit</NavLink> </button> </td>
                                </tr> 


                            </>
                        )
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default Userdata;