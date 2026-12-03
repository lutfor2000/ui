import { Card,Button } from "../ui";
import { useState } from "react";

const Panel = ({title,isActive,onShow,children}) => {

    const [isOpen,setIsOpen] = useState(false)

    return (
        <Card>
            <h3>{title}</h3>
            {
             isActive ? ( <p>{children}</p>) : (<Button onClick = {onShow}>Seen</Button>)
            }
        </Card>
    );
};

export default Panel;