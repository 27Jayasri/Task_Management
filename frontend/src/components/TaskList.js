import React from "react";

function TaskList({ tasks, deleteTask }) {

  return (
    <div>
      <h3>Task List</h3>

      {tasks.map((task) => (
        <div key={task._id}>
          <h4>{task.name}</h4>
          <p>{task.description}</p>

          <button onClick={()=>deleteTask(task._id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default TaskList;