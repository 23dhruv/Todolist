import React, {useState} from "react";
import {useDispatch} from "react-redux";
import {useNavigate} from "react-router";
import {loginSuccess} from "../store/authSlice";

export default function LoginPage() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch("https://dummyjson.com/auth/login", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({
                    username: username,
                    password: password,
                    expiresInMins: 30, // optional, defaults to 60
                }),
               
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Login failed");

            // data contains accessToken and user
            dispatch(loginSuccess({token: data.accessToken, user: data}));
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
            <div className="w-full max-w-md bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-semibold mb-4">Login</h2>
                <form onSubmit={handleLogin}>
                    <input
                        className="w-full p-2 mb-3 border rounded"
                        placeholder="username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        className="w-full p-2 mb-3 border rounded"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button className="w-full p-2 rounded bg-blue-600 text-white" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>
                {error && <p className="mt-3 text-red-600">{error}</p>}

                <div className="mt-4 text-sm text-gray-600">
                    <p>
                        Test credentials (dummyjson): <strong>username: emilys</strong>{" "}
                        <strong>password: emilyspass</strong>
                    </p>
                </div>
            </div>
        </div>
    );
}
