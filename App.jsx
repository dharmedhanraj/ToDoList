import React from 'react'
import { useState } from 'react'

const App = () => {
const [todolist, settodolist] = useState([])
  const savetask=(e)=>{
e.preventDefault()
const task = e.target.toname.value
if(!todolist.includes(task)){
  settodolist([...todolist, task])
}
else{
  alert('Task already exists')
  
}}
function deleteTask(index,value,) {
  settodolist(todolist.filter((t, i) => i !== index))
}
let tasklist = todolist.map((task, index)=>{
  return (<li key={index}>{task}<span onClick={() => deleteTask(index)}> &times; </span></li>)

})
  return (<div>
    <h1>ToDo List</h1>
    <form onSubmit={savetask} className='inp'>
      <input type='text' name='toname' placeholder='Enter a Task'></input>
      <button type='submit'>Add Task</button>


    </form>
    <div className='list'>
      <ul>
      {tasklist}
      </ul>
    </div>
    </div>
  )
}

export default App
