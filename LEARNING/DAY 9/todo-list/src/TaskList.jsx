import TaskItem from "./TaskItem";

function TaskList({tasks}){     // Object destructuring-extract values from the object and stores them in variable
    return (
        <div className="task-list">
            {tasks.map((task) =>(      //its loop through every task in the array
                <TaskItem key={task.id}
                    task={task.text}
                    />   //key-uniqui id and display the text of the current task
            ))}
        </div>
    );
}
export default TaskList;