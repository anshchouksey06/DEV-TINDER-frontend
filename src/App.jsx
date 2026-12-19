import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";
import { LoginPage } from "./components/LoginPage";
import { Body } from "./components/Body";
// import Profile from "./components/Profile";
// import Connections from "./components/Connections";

export const App = () => {
    return (
        <BrowserRouter>
            <Header />

            <main className="pt-20 pb-20 min-h-screen bg-black">
                <Routes>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/Body" element={<Body />} />
                    {/* <Route path="/connections" element={<Connections />} /> */}
                </Routes>
            </main>

            <Footer />
        </BrowserRouter>
    );
};