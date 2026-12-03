import {Row,Button,Input} from "../ui"

const AddTaskForm = () => {
    return (
        <Row>
            <Input placeholder="new work" />
            <Button children={"Add"} />
        </Row>
    );
};

export default AddTaskForm;