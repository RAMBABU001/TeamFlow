import {
  Box,
  Typography,
  Button,
  TextField,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";

import { useAuth } from "../../context/AuthContext";

function TaskHeader({
  search,
  setSearch,
  totalTasks,
  onCreate,
}) {

  const { user } = useAuth();

  return (
    <>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >

        <Box>

          <Typography
            variant="h4"
            fontWeight="bold"
          >
            Tasks
          </Typography>

          <Typography color="text.secondary">
            Total Tasks : {totalTasks}
          </Typography>

        </Box>

        {(user?.role === "Admin" ||
          user?.role === "Project Manager") && (

          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={onCreate}
          >
            New Task
          </Button>

        )}

      </Box>

      <TextField
        fullWidth
        placeholder="Search Tasks..."
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        sx={{ mb: 4 }}
      />

    </>
  );
}

export default TaskHeader;