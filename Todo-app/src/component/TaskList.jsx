import React from "react";
function TaskList({ tasks, onDeleteTask, darkMode, onToggleCompleted }) {
  return (
    <div className="flex flex-col items-center w-full">
      <ul className="flex flex-col items-center gap-2 w-full max-w-md">
        {tasks.map((e) => (
          <li
            className={`flex justify-between items-center rounded-lg px-4 py-3 ${darkMode ? "bg-gray-800 text-white" : "bg-gray-200 text-gray-900"}`}
            key={e.id}
          >
            <span className={e.completed ? "line-through text-gray-400" : ""}>
              {e.name}
            </span>
            <div className="flex items-center gap-2">
              <button
                className={
                  darkMode
                    ? "w-8 h-8 rounded-full bg-red-900 text-red-400 hover:bg-red-800 transition flex items-center justify-center"
                    : "w-8 h-8 rounded-full bg-red-100 text-red-500 hover:bg-red-200 transition flex items-center justify-center"
                }
                onClick={() => onDeleteTask(e.id)}
              >
                X
              </button>
              <button
                className={
                  darkMode
                    ? "w-8 h-8 rounded-full bg-green-900 text-green-400 hover:bg-green-800 transition flex items-center justify-center"
                    : "w-8 h-8 rounded-full bg-green-100 text-green-500 hover:bg-green-200 transition flex items-center justify-center"
                }
                onClick={() => onToggleCompleted(e.id)}
              >
                {e.completed ? "👎" : "👍"}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
