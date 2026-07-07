import {
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

function TaskFilters({

  filters,

  setFilters,

  users = [],

  projects = [],

}) {

  const handleChange = (e) => {

    setFilters({

      ...filters,

      [e.target.name]: e.target.value,

    });

  };

  return (

    <Grid
      container
      spacing={2}
      mb={3}
    >

      {/* Status */}

      <Grid
        size={{ xs: 12, md: 3 }}
      >

        <FormControl fullWidth>

          <InputLabel>Status</InputLabel>

          <Select

            name="status"

            value={filters.status}

            label="Status"

            onChange={handleChange}

          >

            <MenuItem value="">
              All
            </MenuItem>

            <MenuItem value="Todo">
              Todo
            </MenuItem>

            <MenuItem value="In Progress">
              In Progress
            </MenuItem>

            <MenuItem value="Review">
              Review
            </MenuItem>

            <MenuItem value="Done">
              Done
            </MenuItem>

          </Select>

        </FormControl>

      </Grid>

      {/* Priority */}

      <Grid
        size={{ xs: 12, md: 3 }}
      >

        <FormControl fullWidth>

          <InputLabel>
            Priority
          </InputLabel>

          <Select

            name="priority"

            value={filters.priority}

            label="Priority"

            onChange={handleChange}

          >

            <MenuItem value="">
              All
            </MenuItem>

            <MenuItem value="Low">
              Low
            </MenuItem>

            <MenuItem value="Medium">
              Medium
            </MenuItem>

            <MenuItem value="High">
              High
            </MenuItem>

          </Select>

        </FormControl>

      </Grid>

      {/* Assignee */}

      <Grid
        size={{ xs: 12, md: 3 }}
      >

        <FormControl fullWidth>

          <InputLabel>
            Assignee
          </InputLabel>

          <Select

            name="assignedTo"

            value={filters.assignedTo}

            label="Assignee"

            onChange={handleChange}

          >

            <MenuItem value="">
              All
            </MenuItem>

            {users.map((user) => (

              <MenuItem
                key={user._id}
                value={user._id}
              >
                {user.name}
              </MenuItem>

            ))}

          </Select>

        </FormControl>

      </Grid>

      {/* Project */}

      <Grid
        size={{ xs: 12, md: 3 }}
      >

        <FormControl fullWidth>

          <InputLabel>
            Project
          </InputLabel>

          <Select

            name="project"

            value={filters.project}

            label="Project"

            onChange={handleChange}

          >

            <MenuItem value="">
              All
            </MenuItem>

            {projects.map((project) => (

              <MenuItem
                key={project._id}
                value={project._id}
              >
                {project.title}
              </MenuItem>

            ))}

          </Select>

        </FormControl>

      </Grid>

    </Grid>

  );

}

export default TaskFilters;