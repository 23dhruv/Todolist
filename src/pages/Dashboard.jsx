import React from "react";
import {useDispatch, useSelector} from "react-redux";
import {logout} from "../store/authSlice";
import TodoList from "../components/TodoList";

export default function Dashboard() {
    const dispatch = useDispatch();
    const user = useSelector((s) => s.auth.user);

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="max-w-4xl mx-auto">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h1 className="text-2xl font-bold">Todo App</h1>
                        {user && (
                            <p className="text-sm text-gray-600">
                                Welcome, {user.username || user.firstName || user.email}
                            </p>
                        )}
                    </div>
                    <div>
                        <button onClick={handleLogout} className="px-3 py-1 border rounded">
                            Logout
                        </button>
                    </div>
                </div>

                <TodoList />
            </div>
        </div>
    );
}
