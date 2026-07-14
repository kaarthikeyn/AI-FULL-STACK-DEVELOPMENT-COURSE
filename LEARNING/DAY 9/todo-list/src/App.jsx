import TaskForm from "./TaskForm";
import TaskList from "./TaskList";
import TaskItem from "./TaskItem";
import "./App.css";
import { useState } from "react";
function App(){
  const [tasks, setTasks] = useState([]);    //array-because we will store multiple tasks
  function addTask(task){  //function receives the task from taskForm
    const newTask={     //create a new object to represent one task
      id: Date.now(),    //ever task needs a unique id  millisecond
      text: task,     //stores the task
      completed: false,    //when the task is create,it will shows not completed
    };
    setTasks([...tasks,newTask]);  //we use spread operator
  }
  function resetAll(){    //clears every task from the list
    setTasks([]);
  }
  return(
    <div className="app">
      <h1>To-Do LiSt</h1>
      <TaskForm onAddTask={addTask} />
      <button className="reset-btn" onClick={resetAll}>RESET ALL</button>
      <TaskList tasks={tasks}/>
    </div>
  );
}
export default App;