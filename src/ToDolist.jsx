import { useState } from "react";

function Todolist() {
    const [tasks, setTasks] = useState(["learn javascript", "learn react", "Build project"]);
    const [task, setTask] = useState("");


    function handleInputChange(e) {
        setTask(e.target.value);
    }

    function Edit(index){
       const newTask=prompt("Edit the task:", tasks[index]);
       if(newTask!==null && newTask.trim()!==""){
        const newTasks=[...tasks];
        newTasks[index]=newTask;
        setTasks(newTasks);
       } 

    }

    function AddTask() {
        if (task.trim() !== "") {
            setTasks(t => [...tasks, task]);
            setTask("");
        }
    }

    function DeleteTask(index) {
        const newTasks = tasks.filter((_, i) => i !== index);
        setTasks(newTasks);

    }

    function MoveTaskup(index) {
        const newTasks = [...tasks];
        if (index > 0) {
            [newTasks[index], newTasks[index - 1]] = [newTasks[index - 1], newTasks[index]];
            setTasks(newTasks);
        }
    }

    function MoveTaskdown(index) {
        const newTasks = [...tasks];
        if (index < tasks.length - 1) {
            [newTasks[index], newTasks[index + 1]] = [newTasks[index + 1], newTasks[index]];
            setTasks(newTasks);
        }
    }
    
    return (
        <div className="To-Do-List">
            <h1>To-Do List</h1>
            <div>
                <input type="text" placeholder="Enter a task....." value={task} onChange={handleInputChange} />
                <button className="add-button " onClick={AddTask}>Add</button>
            </div>
            <div className="btn">
                <ol>

                    {tasks.map((task, index) => {
                        return (
                            <li key={index}>
                                <span className="text">{task}</span>

                                <div>
                                    <button className="Edit" onClick={()=> Edit(index)}>✏️</button>
                                    <button className="Delete" onClick={() => DeleteTask(index)}>Delete</button>
                                    <button className="Move-up" onClick={() => MoveTaskup(index)}>↑</button>
                                    <button className="Move-down" onClick={() => MoveTaskdown(index)}>↓ </button>

                                </div>


                            </li>
                        );
                    })}
                </ol>
            </div>
        </div>



    );
}
export default Todolist;