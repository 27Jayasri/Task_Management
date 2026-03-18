import React, { useState } from "react";

function AddTask({ loadTasks }) {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const addTask = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, description })
    });

    setName("");
    setDescription("");
    loadTasks();
  };

  return (
    <form onSubmit={addTask}>
      <input
        type="text"
        placeholder="Task Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <button type="submit">Add Task</button>
    </form>
  );
}

export default AddTask;