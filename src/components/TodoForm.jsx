import React, {useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import {addTodoAPI} from "../store/todoSlice";

export default function TodoForm() {
    const [text, setText] = useState("");
    const dispatch = useDispatch();
    const user = useSelector((s) => s.auth.user);

    const handleAdd = (e) => {
        e.preventDefault();
        if (!text.trim()) return;
        const userId = user?.id || 1;
        dispatch(addTodoAPI({todo: text.trim(), userId}));
        setText("");
    };

    return (
        <form onSubmit={handleAdd} className="flex gap-2 mb-4">
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="flex-1 p-2 border rounded"
                placeholder="Add new todo..."
            />
            <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded">
                Add
            </button>
        </form>
    );
}
