import { useState } from "react";
import { initialTasks } from "../data/tasks";
import { Stack } from "../ui";
import AddTaskForm from "./AddTaskForm";
import FilterTabs from "./FilterTabs";
import SearchBar from "./SearchBar";
import TaskList from "./TaskList";
import TaskSummary from "./TaskSummary";

const TaskApp = () => {

    const [tasks,setTask] = useState(initialTasks);
    const [searchText,setSearchText] = useState("");
    const [statusFilter,setStatusFilter] = useState("all");

    const visibleTasks = tasks.filter((task) => {
        const matchesSearch = task.title
        .toLowerCase().includes(searchText.toLowerCase());

        const matchesStatus = statusFilter === "all" || (statusFilter === "done" ? task.done : !task.done)

        return matchesSearch && matchesStatus;
    })

    const doneCount = tasks.filter((task) => task.done ).length;

    return (
        <Stack>
            <SearchBar serchText={searchText} />
            <FilterTabs statusFilter={statusFilter} />
            <AddTaskForm/>
            <TaskList tasks={visibleTasks} />
            <TaskSummary total={tasks.length} done={doneCount} />
        </Stack>
    );
};

export default TaskApp;