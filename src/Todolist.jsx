import {useState} from "react";

const Todolist = () =>{

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    const handleInputChange = (event) => {
        setNewTask(event.target.value);
    }

    const addtask = () => {
        if(newTask.trim() !== ""){
            setTasks (t => [...t, newTask]);
            setNewTask ("");
        }

    }

    const deletetask = (index) => {
        const updatedTasks = tasks.filter((_, i) => i !== index)
        setTasks(updatedTasks);
        alert("Todolist deleted successfully.");
    }

    const movetaskUp = (index) => {
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]]=
                [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    const movetaskDown = (index) => {
        if(index < tasks.length - 1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]]=
                [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }


    return(
        <>
            <div className='todo-list'>
                <div className='text'>
                    <p>To Do List ! </p>
                </div>


                <div>
                    <input
                        type='text'
                        placeholder='Enter the task...'
                        value={newTask}
                        onChange={handleInputChange}/>
                    <button
                        className='add-btn'
                        onClick={addtask}>
                        Add
                    </button>
                </div>


                <ol>
                    {tasks.map ((task, index) =>
                        <li key={index}>
                            <span className='text'>{task}</span>
                            <button
                                className='delete-btn'
                                onClick={() => deletetask(index)}>
                                Delete
                            </button>

                            <button
                                className='move-btn'
                                onClick={() => movetaskUp(index)}>
                                UP👆
                            </button>

                            <button
                                className='move-btn'
                                onClick={() => movetaskDown(index)}>
                                Down👇
                            </button>
                        </li>
                    )}
                </ol>
            </div>
        </>
    )
}
export default Todolist;