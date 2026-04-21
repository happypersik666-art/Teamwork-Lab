import React from 'react';

const TaskCard = ({ task, updateTaskStatus }) => {
  return (
    <div className="task-card">
      <p className={`task-text ${task.status === 'done' ? 'completed' : ''}`}>
        {task.text}
      </p>
      <button
        onClick={() => updateTaskStatus(task.id)}
        className="complete-button"
      >
        Отметить как выполненное
      </button>
    </div>
  );
};

export default TaskCard;
import { useState, useEffect } from 'react';
const [tasks, setTasks] = useState([]);
const updateTaskStatus = (taskId) => {
  const updatedTasks = tasks.map((task) =>
    task.id === taskId ? { ...task, status: 'done' } : task
  );
  setTasks(updatedTasks);
  // Также сохраняем изменения в localStorage
  localStorage.setItem('tasks', JSON.stringify(updatedTasks));
};
<><TaskCard task={task} updateTaskStatus={updateTaskStatus} /><button
    onClick={() => updateTaskStatus(task.id)}
    className="complete-button"
>
    {task.status === 'done' ? 'Выполнено' : 'Отметить как выполненное'}
</button></>

