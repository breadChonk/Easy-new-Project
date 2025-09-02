import React, { useState } from 'react';

function ToDoList() {

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("Eat Breakfast", "Brush your teeth", "Go to work");
    function handleInputChange(event) {
        setNewTask(event.target.value);
    }
    function addTask() { 

    }
    function deleteTask(index) {

    }
    function moveTaskUp(index) {

    }
    function moveTaskDown(index) { 

    }
    return (<div className="to-do-list">
        <h1>My To-Do List</h1>
        <div> 
            <input 
            type="text" 
            placeholder="Add a new task..."
            value={newTask}
            onChange={handleInputChange}
            />
            <button className="add-button" onClick={addTask}>
                Add
            </button>
        </div>
        <ol>
            {tasks.map((task, index) => (
                <li key={index}>
                    <span className="task-text">{task}</span>
                    <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                    <button className="move-up-button" onClick={() => moveTaskUp(index)}>Up</button>
                    <button className="move-down-button" onClick={() => moveTaskDown(index)}>Down</button>
                </li>
            ))}
        </ol>
    </div>)
}
export default ToDoList;