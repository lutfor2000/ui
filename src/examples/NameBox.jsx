import { Input } from "../ui";

const NameBox = ({label,name,onNameChange}) => {

    return (
        <div>
            <p>{label}</p>
            <Input value={name} onChange={(e)=> onNameChange(e.target.value)} />
            <span>{name}</span>
        </div>
    );
};

export default NameBox;