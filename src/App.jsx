import { useState, useEffect } from 'react';
import './App.css';
import Navbar from './Navbar/Navbar';
import TaskList from './Task/TaskList';
import Footer from './Footer/Footer';

function App() {

  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem('tasks');

  return savedTasks
    ? JSON.parse(savedTasks)
    : [];
  });

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (task, description) => {
    const newTask = {
      id: Date.now(),
      task,
      description
    };

    setTasks([...tasks, newTask]);
  };

  const deleteTask = (id) => {
  setTasks(tasks.filter(task => task.id !== id));
};

const completeTask = (id) => {
  setTasks(
    tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    )
  );
};

  return (
    <div className="App">
      <Navbar addTask={addTask} />
      <TaskList tasks={tasks}
        deleteTask={deleteTask}
        completeTask={completeTask} />
      <Footer />
    </div>
  );
}

export default App;