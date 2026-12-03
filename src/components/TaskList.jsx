import { Stack } from "../ui";
import TaskItem from "./TaskItem";

const TaskList = ({tasks}) => {
    return (
        <Stack>
            {
                tasks.map((task)=>(
                   <TaskItem key={task.id} task={task}/>
                ))
            }
        </Stack>
    );
};

export default TaskList;