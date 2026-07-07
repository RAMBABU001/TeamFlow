import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  Divider,
} from "@mui/material";

function RecentProjects({ projects }) {

  return (
    <Card
      sx={{
        bgcolor:"#111827",
        color:"#fff",
        borderRadius:4,
        height:"100%"
      }}
    >

      <CardContent>

        <Typography
          variant="h6"
          mb={2}
        >
          Recent Projects
        </Typography>

        <List>

          {projects.slice(0,5).map(project=>(

            <div key={project._id}>

              <ListItem>

                {project.title}

              </ListItem>

              <Divider/>

            </div>

          ))}

        </List>

      </CardContent>

    </Card>
  );

}

export default RecentProjects;