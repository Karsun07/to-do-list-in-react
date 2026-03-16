import React, { useState } from "react";
import ReactDOM from "react-dom/client";

function ToDoList(){
    const [task,setTask] = useState("");
    const [tasks,setTasks] = useState([]);

    function addTask(){
        setTasks([...tasks,task]);
        setTask("");
    }

    function removeTask(){
        setTasks(tasks.slice(0,-1)); 
    }

    return (
        <div>
            <h1>To Do List</h1>
            <input 
                placeholder="Task Name" value={task} onChange={(e)=>setTask(e.target.value)}
            />

            <button onClick={addTask}>Add Task</button>
            <button onClick={removeTask}>Remove Task</button>

            {tasks.map((t,i)=>(
                <h2 key={i}>{t}</h2>
            ))}
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ToDoList/>);