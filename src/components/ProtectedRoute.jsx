// src/components/ProtectedRoute.jsx
import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";

export const ProtectedRoute = () => {
    const user = useSelector((store) => store.user);
    return user ? <Outlet /> : <Navigate to="/login" replace />;
};
