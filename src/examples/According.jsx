import { Stack } from "../ui";
import Panel from "./Panel";
import { useState } from "react";

const According = () => {

    const items =[
        {title : "state কি", body:"কোনো compoent যা মনে রাখে"},
        {title : "props কি", body:"parent থেকে child এ পাঠানো ডেটা"},
        {title : "event কি", body:"ক্লিক বা টাইপ এর মতো ঘটনা"}
    ]

    const [activeIndex,setActiveIndex] = useState(0)

    return (
        <Stack>
            {
                items.map((item,index)=>(

                    <Panel key={item.title} title={item.title} isActive={activeIndex == index} onShow={()=>setActiveIndex(index)}>
                        {item.body}
                    </Panel>
                    
                ))
            }
        </Stack>
    );
};

export default According;