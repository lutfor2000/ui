import React from 'react';

const TaskSummary = ({total,done}) => {
    return (
       <p>total {total} work, end {done}</p>
    );
};

export default TaskSummary;