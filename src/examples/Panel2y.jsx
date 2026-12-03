import { Card,Button } from "../ui";
import { useState } from "react";

const Panel = ({title,children}) => {

    const [isOpen,setIsOpen] = useState(false)

    return (
        <Card>
            <h3>{title}</h3>
            {
             isOpen ? ( <p>{children}</p>) : (<Button onClick = {()=>setIsOpen(true)}>Seen</Button>)
            }
        </Card>
    );
};

export default Panel;