import {
Card,
CardContent,
Typography,
List,
ListItem,
Divider
} from "@mui/material";

function RecentTasks({tasks}){

return(

<Card
sx={{
bgcolor:"#111827",
color:"#fff",
borderRadius:4
}}
>

<CardContent>

<Typography
variant="h6"
mb={2}
>

Recent Tasks

</Typography>

<List>

{tasks.slice(0,5).map(task=>(

<div key={task._id}>

<ListItem>

{task.title}

</ListItem>

<Divider/>

</div>

))}

</List>

</CardContent>

</Card>

);

}

export default RecentTasks;