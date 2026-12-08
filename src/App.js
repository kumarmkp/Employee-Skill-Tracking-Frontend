
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import AdminLogin from "./components/AdminLogin";
import EmployeeLogin from "./components/EmployeeLogin";
import Employee from "./components/Employee";
import AdminDashboard from "./components/AdminDashboard";
import EmployeeProfile from "./components/EmployeeProfile";
import TrainingProgress from "./components/TrainingProgress";

function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* Home */}
                <Route
                    path="/"
                    element={<Home />}
                />

                {/* Login */}
                <Route
                    path="/admin-login"
                    element={<AdminLogin />}
                />

                <Route
                    path="/employee-login"
                    element={<EmployeeLogin />}
                />

                {/* Admin Dashboard */}
                <Route
                    path="/admin-dashboard"
                    element={<AdminDashboard />}
                />

                {/* Employee Dashboard */}
                <Route
                    path="/employee-dashboard"
                    element={<EmployeeProfile />}
                />

                {/* Training Progress */}
                <Route
                    path="/training-progress"
                    element={<TrainingProgress />}
                />

            </Routes>

        </BrowserRouter>

    );

}

export default App;
