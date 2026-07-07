import {
  Paper,
  Typography,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  Avatar,
  Stack,
} from "@mui/material";

import FolderIcon from "@mui/icons-material/Folder";
import TaskIcon from "@mui/icons-material/Task";
import PersonIcon from "@mui/icons-material/Person";

function SearchResults({

  results,

  onClose,

}) {

  if (
    !results ||
    (
      results.projects.length === 0 &&
      results.tasks.length === 0 &&
      results.users.length === 0
    )
  ) {

    return (

      <Paper
        sx={{
          position: "absolute",
          top: 55,
          left: 0,
          width: "100%",
          bgcolor: "background.paper",
          color: "#fff",
          borderRadius: 3,
          p: 2,
          zIndex: 1000,
        }}
      >

        <Typography
          color="text.secondary"
          align="center"
        >
          No Results Found
        </Typography>

      </Paper>

    );

  }

  return (

    <Paper
      sx={{
        position: "absolute",
        top: 55,
        left: 0,
        width: "100%",
        bgcolor: "background.paper",
        color: "#fff",
        borderRadius: 3,
        overflow: "hidden",
        zIndex: 1000,
        maxHeight: 450,
        overflowY: "auto",
      }}
    >

      {/* Projects */}

      {results.projects.length > 0 && (

        <>

          <Typography
            p={2}
            fontWeight="bold"
          >
            📁 Projects
          </Typography>

          <List>

            {results.projects.map((project) => (

              <ListItemButton
                key={project._id}
                onClick={onClose}
              >

                <FolderIcon
                  sx={{
                    mr: 2,
                    color: "#3b82f6",
                  }}
                />

                <ListItemText
                  primary={project.title}
                />

              </ListItemButton>

            ))}

          </List>

          <Divider />

        </>

      )}

      {/* Tasks */}

      {results.tasks.length > 0 && (

        <>

          <Typography
            p={2}
            fontWeight="bold"
          >
            📋 Tasks
          </Typography>

          <List>

            {results.tasks.map((task) => (

              <ListItemButton
                key={task._id}
                onClick={onClose}
              >

                <TaskIcon
                  sx={{
                    mr: 2,
                    color: "#8b5cf6",
                  }}
                />

                <ListItemText

                  primary={task.title}

                  secondary={

                    task.project?.title

                  }

                />

              </ListItemButton>

            ))}

          </List>

          <Divider />

        </>

      )}

      {/* Users */}

      {results.users.length > 0 && (

        <>

          <Typography
            p={2}
            fontWeight="bold"
          >
            👥 Users
          </Typography>

          <List>

            {results.users.map((user) => (

              <ListItemButton
                key={user._id}
                onClick={onClose}
              >

                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                >

                  <Avatar
                    src={user.profileImage}
                  >

                    {!user.profileImage &&
                      <PersonIcon />
                    }

                  </Avatar>

                  <ListItemText

                    primary={user.name}

                    secondary={user.email}

                  />

                </Stack>

              </ListItemButton>

            ))}

          </List>

        </>

      )}

    </Paper>

  );

}

export default SearchResults;