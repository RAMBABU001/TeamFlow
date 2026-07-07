import {
ResponsiveContainer,
PieChart,
Pie,
Cell,
Tooltip
} from "recharts";

function Statistics({dashboard}){

const data=[

{
name:"Completed",
value:dashboard.completedTasks
},

{
name:"Pending",
value:dashboard.pendingTasks
}

];

return(

<ResponsiveContainer
width="100%"
height={300}
>

<PieChart>

<Pie

data={data}

dataKey="value"

outerRadius={100}

>

<Cell fill="#00bfff"/>

<Cell fill="#ff0088"/>

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

);

}

export default Statistics;