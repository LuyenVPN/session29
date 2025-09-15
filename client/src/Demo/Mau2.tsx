import React, { useEffect, useState } from "react";
import { axiosInstance } from "./http";

type TodoType = {
  id: number;
  name: string;
  completed: boolean;
};

export default function TodoListAxios() {
  const [todos, setTodos] = useState<TodoType[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // GET all
  const fetchTodo = async (): Promise<void> => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get<TodoType[]>("todos");
      setTodos(response.data);
    } catch (error) {
      console.log("Error: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  // POST add new
  const handleAddTodo = async (): Promise<void> => {
    try {
      const response = await axiosInstance.post("todos", {
        name: "Build web app",
        completed: false,
      });
      if (response.status === 201) {
        alert("Them moi cong viec thanh cong");
        fetchTodo();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  // PUT update
  const handleUpdate = async (todo: TodoType) => {
    try {
      const response = await axiosInstance.put(`todos/${todo.id}`, {
        name: "Todo Updated",
        completed: true,
      });
      if (response.status === 200) {
        alert("Cap nhat cong viec thanh cong");
        fetchTodo();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  // DELETE
  const handleDelete = async (todo: TodoType) => {
    const isConfirmDelete = confirm(`Ban co muon xoa cong viec ${todo.name} khong?`);
    if (!isConfirmDelete) return;

    try {
      const response = await axiosInstance.delete(`todos/${todo.id}`);
      if (response.status === 200) {
        alert("Xoa cong viec thanh cong");
        fetchTodo();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };

  useEffect(() => {
    fetchTodo();
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Todo list</h2>
      <button onClick={handleAddTodo}>Add todo</button>

      {isLoading ? (
        <p>Dang tai du lieu...</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <li key={todo.id} style={{ marginTop: 8 }}>
              <span>
                {todo.name} - {todo.completed ? "hoan thanh" : "chua xong"}
              </span>
              <div style={{ display: "inline-flex", gap: 8, marginLeft: 12 }}>
                <button onClick={() => handleUpdate(todo)}>Update</button>
                <button onClick={() => handleDelete(todo)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
