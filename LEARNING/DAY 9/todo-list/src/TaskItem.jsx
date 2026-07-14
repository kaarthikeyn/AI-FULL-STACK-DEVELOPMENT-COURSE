function TaskItem({ task }){
    return(
        <div className="task-item">
            {task}
            {/* {task.map((task) => (
                <TaskItem key={task.id} task={task} />
            ))} */}
        </div>
    );
}
export default TaskItem;