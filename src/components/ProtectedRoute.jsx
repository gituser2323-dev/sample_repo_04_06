import React from 'react'
import { Navigate } from 'react-router-dom'



const ProtectedRoute = ({ user, loading, allowedRole, children }) => {

    if (loading) {
        return <h1>loading.......</h1>
    }
    
    if (!user) {
        return <Navigate to="/login" />
    }

    if(allowedRole && !allowedRole.includes(user.role))
    {
        return <Navigate to="/unauthorized"/>
    }

    return children

}

export default ProtectedRoute