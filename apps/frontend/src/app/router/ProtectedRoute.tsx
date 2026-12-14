import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../hooks";

export function ProtectedRoute() {
    const { isLoading, isAuthenticated } = useAppSelector((state) => state.auth)

    if (!isLoading && !isAuthenticated) {
        return <Navigate to='/auth' replace />
    }
return (
    <>
        { isLoading
            ? <p>Загрузка...</p>
            : <Outlet />
        }
    </>
)}