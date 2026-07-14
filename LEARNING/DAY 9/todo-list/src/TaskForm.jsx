import { useState } from "react";  //import the usestate from react // store data that can change
function TaskForm({ onAddTask }){  //create a taskForm Component
    const [task,setTask]=useState("");  //create a state variable-initial its 0
    function submit(event){     //this function runs when the form is submitted
        event.preventDefault();
        if(task.trim()===""){   //ignore empty or whitespace-only input
            return;
        }
        onAddTask(task);
        setTask("");
    }
    function reset(){   //reset button
        setTask("");
    }
    return(
        <form className="task-form" onSubmit={submit}>
            <input type="text"
            className="task-input"
            placeholder="Enter A Task"
            value={task}                    //it display the value stored in the task state inside the input box
            onChange={(event) => setTask(event.target.value)} />
            <button type="submit">ADD TASK</button>
            <button type="button" onClick={reset}>RESET</button>
        </form>                             //update the task state when the user types in  the input
    )
}
export default TaskForm;