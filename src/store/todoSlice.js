import {createSlice, createAsyncThunk} from "@reduxjs/toolkit";

export const fetchAllTodos = createAsyncThunk("todos/fetchAll", async () => {
    const res = await fetch("https://dummyjson.com/todos");
    const data = await res.json();
    return data.todos || [];
});

export const addTodoAPI = createAsyncThunk("todos/add", async ({todo, userId}) => {
    const res = await fetch("https://dummyjson.com/todos/add", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({todo, completed: false, userId}),
    });
    return await res.json();
});

export const updateTodoAPI = createAsyncThunk("todos/update", async ({id, changes}) => {
    const res = await fetch(`https://dummyjson.com/todos/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(changes),
    });
    return await res.json();
});

export const deleteTodoAPI = createAsyncThunk("todos/delete", async (id) => {
    await fetch(`https://dummyjson.com/todos/${id}`, {method: "DELETE"});
    return id;
});
export const fetchTodosByUser = createAsyncThunk("todos/fetchByUser", async (userId, thunkAPI) => {
    try {
        const res = await fetch(`https://dummyjson.com/todos/user/${userId}`);
        const data = await res.json();
        return data.todos;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.message);
    }
});

const todosSlice = createSlice({
    name: "todos",
    initialState: {list: [], loading: false, error: null},
    reducers: {},
    extraReducers: (builder) => {
        builder
        .addCase(fetchTodosByUser.pending, (s) => {
            s.loading = true;
        })
        .addCase(fetchTodosByUser.fulfilled, (s, a) => {
            s.loading = false;
            s.list = a.payload;
        })
        .addCase(fetchTodosByUser.rejected, (s, a) => {
            s.loading = false;
            s.error = a.error.message;
        })

        .addCase(fetchAllTodos.pending, (s) => {
            s.loading = true;
        })
        .addCase(fetchAllTodos.fulfilled, (s, a) => {
            s.loading = false;
            s.list = a.payload;
        })
        .addCase(fetchAllTodos.rejected, (s, a) => {
            s.loading = false;
            s.error = a.error.message;
        })

        .addCase(addTodoAPI.fulfilled, (s, a) => {
            s.list.unshift(a.payload);
        })
        .addCase(updateTodoAPI.fulfilled, (s, a) => {
            const idx = s.list.findIndex((t) => t.id === a.payload.id);
            if (idx > -1) s.list[idx] = a.payload;
        })
        .addCase(deleteTodoAPI.fulfilled, (s, a) => {
            s.list = s.list.filter((t) => t.id !== a.payload);
        });
    },
});

export default todosSlice.reducer;
