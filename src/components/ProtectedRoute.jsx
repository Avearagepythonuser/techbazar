import { useContext } from "react";
import { UserContext } from "../context/UserContext";
import { Navigate, Outlet, useLocation } from "react-router";

export function ProtectedRoute() {
    const {isLoggedIn, isLoading} = useContext(UserContext)
    const location = useLocation()

    if (isLoading) return null;

    if (!isLoggedIn) return <Navigate to="/login" replace state={{ from: location.pathname }}/>

    else return <Outlet/>
}