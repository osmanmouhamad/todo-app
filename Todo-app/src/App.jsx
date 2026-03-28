import React, { useState, useEffect } from "react";
import AddTask from "./component/AddTask";
import TaskList from "./component/TaskList";

function App() {
  const [IsDarkMode, setIsDarkMode] = useState(false);
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("tasks")
    return savedTasks ? JSON.parse(savedTasks) : []
});
  const toggleDarkMode = () => {
    setIsDarkMode(!IsDarkMode);
  };
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  const handleDeleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
  const handleCompleted = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };
  return (
    <div
      className={`min-h-screen flex flex-col items-center ${IsDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}
    >
      <button onClick={toggleDarkMode}>{IsDarkMode ? "🌞" : "🌚"}</button>
      <AddTask tasks={tasks} setTasks={setTasks} darkMode={IsDarkMode} />
      <TaskList
        tasks={tasks}
        onDeleteTask={handleDeleteTask}
        darkMode={IsDarkMode}
        onToggleCompleted={handleCompleted}
      />
    </div>
  );
}

export default App;
