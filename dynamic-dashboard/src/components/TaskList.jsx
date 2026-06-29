function TaskList() {
   const tasksArr = [{taskName : "task1", completed : true },
                    {taskName : "task2", completed : false },
                    {taskName : "task3", completed: true}];
        
        return(
        <div>
            <h3>Your Tasks:</h3>
            <ul>
                {tasksArr.map((task, index) => (
                    <li>
                        {task.taskName} {task.completed ? "✅" : "❌"}
                    </li>
                ))}
            </ul>
        </div>
        );
};
export default TaskList;