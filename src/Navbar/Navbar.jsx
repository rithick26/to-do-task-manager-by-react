import { useState } from 'react';
import './Navbar.css';

function Navbar({ addTask }) {

    const [taskName, setTaskName] = useState('');
    const [taskDesc, setTaskDesc] = useState('');

    const handleAdd = () => {

        if(taskName.trim() === '') return;

        addTask(taskName, taskDesc);

        setTaskName('');
        setTaskDesc('');
    };

    return (
        <nav className="Navbar">
            <h1><center>To - Do Task Manager</center></h1>

            <input
                type="text"
                placeholder="Task Name"
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
            />

            <input
                type="text"
                placeholder="Task Description"
                value={taskDesc}
                onChange={(e) => setTaskDesc(e.target.value)}
            />

            <button onClick={handleAdd}>
                Add Task
            </button>
        </nav>
    );
}

export default Navbar;