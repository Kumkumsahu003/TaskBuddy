import React, { useState, useEffect } from 'react'
import TaskForm from './Component/TaskForm'
import TaskList from './Component/TaskList'
import ProgressTracker from './Component/ProgressTracker'
import './Style.css'

export default function App() {
const[tasks, setTasks] = useState( [] );
useEffect(()=>{
  localStorage.setItem("tasks", JSON.stringify(tasks))
})
  const addTask = (task) => {
setTasks([...tasks,task]);
  }

  const updateTask = (updatedTask, index) => {
const newtask = [...tasks];
newtask[index] = updatedTask;
setTasks(newtask); 
  }
   const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i != index))
   }

   const clearTasks = () => {
    setTasks([]);
   }
  return (
    <div>
  <header>
<h1>TaskBuddy</h1>
<p><i>Your friendly Task Manager</i></p>
</header>
<TaskForm addTask = {addTask} />
<TaskList tasks = {tasks} 
updateTask = {updateTask} 
deleteTask = {deleteTask} />
<ProgressTracker  tasks = {tasks}/>
{tasks.length>0 && (<button className='clear-btn' onClick={clearTasks}>Clear All Tasks</button>)}

    </div>
  )
}
