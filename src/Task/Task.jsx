import style from './Task.module.css'
import bin from '../assets/bin.png'
import check from '../assets/check.png'


function Task(props) {



    return(
        <div className = {style.card}>
            <div className = {style.buttons}>
                <button onClick={() => props.completeTask(props.id)} >✏️</button>
                <button onClick={() => props.deleteTask(props.id)}>🗑️</button>
            </div>
            
            <h3 className={props.completed ? style.completed : ""}>
            {props.task}
            </h3>

            <p className={props.completed ? style.completed : ""}>
            {props.description}
            </p>


        </div>
    );
}

export default Task;