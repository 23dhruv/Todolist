import {useEffect, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {fetchTodosByUser} from "../store/todoSlice";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";

export default function TodoList() {
    const dispatch = useDispatch();
    const {list: todos, loading, error} = useSelector((s) => s.todos);
    const {user} = useSelector((s) => s.auth);

    // ✅ Local filters
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all"); // all | completed | pending

    useEffect(() => {
        if (user?.id) {
            dispatch(fetchTodosByUser(user.id));
        }
    }, [dispatch, user?.id]);

    // ✅ Filter logic
    const filteredTodos = todos.filter((t) => {
        const matchesSearch = t.todo.toLowerCase().includes(search.toLowerCase());
        const matchesStatus =
            status === "all" || (status === "completed" && t.completed) || (status === "pending" && !t.completed);

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow">
            <h1 className="text-2xl font-bold mb-4">Todo List</h1>

            <TodoForm />

            {/* 🔎 Filters */}
            <div className="flex gap-3 mb-4">
                <input
                    type="text"
                    className="flex-1 p-2 border rounded"
                    placeholder="Search todos..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <select className="p-2 border rounded" value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="all">All</option>
                    <option value="completed">Completed</option>
                    <option value="pending">Pending</option>
                </select>
            </div>

            {loading && <p>Loading todos...</p>}
            {error && <p className="text-red-600">{error}</p>}

            <ul className="space-y-3">
                {filteredTodos.map((t) => (
                    <TodoItem key={t.id} todo={t} />
                ))}
            </ul>

            {filteredTodos.length === 0 && !loading && <p className="text-gray-500 mt-4">No todos found.</p>}
        </div>
    );
}
