import React, { useState } from "react";

function AddTask({ tasks, setTasks, darkMode }) {
  const [taskName, setTaskName] = useState("");
  const handleAddTask = () => {
    if (!taskName.trim()) return;
    setTasks([...tasks, { id: Date.now(), name: taskName, completed: false }]);
    setTaskName("");
  };
  return (
    <div className={"flex flex-col items-center gap-4 p-4"}>
      <h1
        className={`text-3xl font-bold text-center ${darkMode ? "text-white" : "text-gray-800"}`}
      >
        Add Task
      </h1>
      <input
        className={
          darkMode
            ? "bg-gray-800 border border-gray-600 rounded-lg px-3 py-2 text-sm outline-none focus:border-white text-white"
            : "border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-black"
        }
        type="text"
        placeholder="Enter task"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
      />
      <button
        className={
          darkMode
            ? "bg-gray-800 rounded-lg p-4 shadow-md mb-4 text-amber-50"
            : "bg-white rounded-lg p-4 shadow-md mb-4 text-black"
        }
        onClick={handleAddTask}
      >
        Add
      </button>
    </div>
  );
}

export default AddTask;
