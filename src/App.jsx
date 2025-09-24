import React from "react";
import {BrowserRouter as Router, Routes, Route, Navigate} from "react-router";
import {useSelector} from "react-redux";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";

function ProtectedRoute({children}) {
    const token = useSelector((s) => s.auth.token);
    if (!token) return <Navigate to="/login" replace />;
    return children;
}

export default function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/login" element={<LoginPage />} />
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
        </Router>
    );
}
