
import { useEffect, useState } from "react";
import { getTodos, addTodo, updateTodo, deleteTodo } from "./todApi";

function Main() {
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");
  // const [editId, setEditId] = useState(null);
  
  const handleSubmit = async () => {
    setTodos([...todos, { task }]);
  }
  
  useEffect(() => {
    console.log("task is ", task);
  }, []); 
  
  return (
    <div className="App" style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>My ToDo App </h2>

      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={{
          padding: "10px",
          width: "300px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />
      <button
        onClick={handleSubmit}
        style={{
          padding: "10px 15px",
          borderRadius: "5px",
          border: "none",
          background: "#28a745",
          color: "#fff",
          cursor: "pointer",
          marginLeft: "10px",
        }}
      >
        Add Task
      </button>

      <ul style={{ listStyle: "none", padding: 0, marginTop: "20px" }}>
        {todos.map((item) => (
          <li
            key={item.id}
            style={{
              background: "#f8f9fa",
              padding: "10px",
              margin: "8px auto",
              width: "400px",
              borderRadius: "5px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #ddd",
            }}
          >
            <span>{item.task}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Main;
