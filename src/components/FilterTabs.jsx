import { Button,Row } from "../ui";

const options = [
    {value: "All", label:"All"},
    {value: "active", label:"Baki"},
    {value: "done", label:"End"},
]

const FilterTabs = ({statusFilter}) => {
    return (
        <Row>
            {
                options.map((option)=>(
                    <Button key={option.value} variant={option.value === statusFilter ? "primary" : "secondary"} children={option.label} />
                ))
            }
        </Row>
    );
};

export default FilterTabs;