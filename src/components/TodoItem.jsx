import React, {useState, useEffect} from "react";
import {useDispatch} from "react-redux";
import {updateTodoAPI, deleteTodoAPI} from "../store/todoSlice";

export default function TodoItem({todo}) {
    const dispatch = useDispatch();
    const [editing, setEditing] = useState(false);
    const [text, setText] = useState(todo.todo);

    useEffect(() => setText(todo.todo), [todo.todo]);

    const saveEdit = () => {
        if (!text.trim()) return;
        dispatch(updateTodoAPI({id: todo.id, changes: {todo: text.trim()}}));
        setEditing(false);
    };

    return (
        <li className="flex items-center justify-between p-3 border rounded">
            <div className="flex items-center gap-3">
                <input
                    type="checkbox"
                    checked={!!todo.completed}
                    onChange={() => dispatch(updateTodoAPI({id: todo.id, changes: {completed: !todo.completed}}))}
                />

                {editing ? (
                    <input
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && saveEdit()}
                        className="p-1 border rounded"
                        autoFocus
                    />
                ) : (
                    <span style={{textDecoration: todo.completed ? "line-through" : "none"}}>{todo.todo}</span>
                )}
            </div>

            <div className="flex gap-2">
                {editing ? (
                    <>
                        <button onClick={saveEdit} className="px-2 py-1 bg-blue-600 text-white rounded">
                            Save
                        </button>
                        <button
                            onClick={() => {
                                setEditing(false);
                                setText(todo.todo);
                            }}
                            className="px-2 py-1 border rounded"
                        >
                            Cancel
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => setEditing(true)} className="px-2 py-1 bg-yellow-500 text-white rounded">
                            Edit
                        </button>
                        <button
                            onClick={() => dispatch(deleteTodoAPI(todo.id))}
                            className="px-2 py-1 bg-red-600 text-white rounded"
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>
        </li>
    );
}
