import { Row,Checkbox,Button } from "../ui";

const TaskItem = ({task}) => {
    return (
       <Row>
           <Checkbox label={task.title} checked={task.done} readOnly/>
           <Button variant="danger">Delete</Button>
       </Row>
    );
};

export default TaskItem;