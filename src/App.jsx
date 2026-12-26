import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";

import Header from "./components/Header";
import Footer from "./components/Footer";
import { LoginPage } from "./components/LoginPage";

import { ProtectedRoute } from "./components/ProtectedRoute";
import { BASE_URL } from "./utils/constant";
import { addUser } from "./utils/userSlice";

import { Body } from "./components/Body";
import Profile from "./components/Profile";

import ConnectionsRequest from "./components/ConnectionsRequest";
import Connections from "./components/Connections";
import UpdateProfile from "./components/UpdateProfile";
export const App = () => {
    const dispatch = useDispatch();
    const user = useSelector((store) => store.user);
    const [checking, setChecking] = useState(true);

    // On first load / refresh, check if the cookie is still valid
    useEffect(() => {
        const checkSession = async () => {
            try {
                const res = await axios.get(BASE_URL + "/user/profile/view", {
                    withCredentials: true,
                });
                dispatch(addUser(res.data));
            } catch (err) {
                // not logged in, user stays null
            } finally {
                setChecking(false);
            }
        };
        checkSession();
    }, []);

    if (checking) {
        return <div className="min-h-screen bg-black text-white p-6">Loading...</div>;
    }

    return (
        <BrowserRouter>
          <div className="app-shell">
            <Header />

            <main className="app-main bg-black">
                <Routes>
                    <Route path="/" element={<Navigate to={user ? "/Body" : "/login"} replace />} />
                    <Route path="/login" element={user ? <Navigate to="/Body" replace /> : <LoginPage />} />

                    {/* Everything inside here requires login */}
                    <Route element={<ProtectedRoute />}>
                        <Route path="/Body" element={<Body />} />
                        <Route path="/ConnectionsRequest" element={<ConnectionsRequest />} />
                        <Route path="/profile" element={<Profile />} />
                         <Route path="/Connections" element={<Connections/>} />
                            <Route path="UpdateProfile" element={<UpdateProfile/>} />
                    </Route>

                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </main>

            <Footer />
          </div>
        </BrowserRouter>
    );
};