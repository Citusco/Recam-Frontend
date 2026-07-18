import { Navigate } from "react-router-dom"
import { useAppSelector } from "../hooks/useAppDispatch"
import HomePage from "../pages/HomePage"


function RootRoute() {
    const { isAuthenticated, role } = useAppSelector((state) => state.auth)

    if (isAuthenticated && role == 'Admin') {
        return <Navigate replace to="/admin" />
    }

    if (isAuthenticated && role == 'Agent') {
        return <Navigate replace to="/agent" />
    }

    return <HomePage />

}

export default RootRoute