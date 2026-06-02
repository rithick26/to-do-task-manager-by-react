import './TaskList.css';
import Task from './Task';

function TaskList({ tasks, deleteTask, completeTask }) {

    return (
        <div className="TaskContainer">
            {tasks.map((task) => (
                <Task
                    key={task.id}
                    id={task.id}
                    task={task.task}
                    description={task.description}
                    completed={task.completed}
                    deleteTask={deleteTask}
                    completeTask={completeTask}
                />
            ))}
        </div>
    );
}

export default TaskList;