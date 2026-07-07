import { useEffect, useState } from "react";
import {
  Grid,
  Pagination,
  Stack,
} from "@mui/material";
import { toast } from "react-hot-toast";
import { getUsers } from "../api/userApi";
import { getProjects } from "../api/projectApi";

import DashboardLayout from "../layouts/DashboardLayout";
import Loader from "../components/ui/Loader";

import TaskCard from "../components/tasks/TaskCard";
import TaskDialog from "../components/tasks/TaskDialog";
import TaskHeader from "../components/tasks/TaskHeader";
import EmptyTasks from "../components/tasks/EmptyTasks";
import TaskDetailsDialog from "../components/taskDetails/TaskDetailsDialog";
import TaskFilters from "../components/tasks/TaskFilters";

import {
  getTasks,
  createTask,
  deleteTask,
} from "../api/taskApi";

function Tasks() {
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

const tasksPerPage = 6;
  const [open, setOpen] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [filters, setFilters] = useState({

  status: "",

  priority: "",

  assignedTo: "",

  project: "",

});
const [users, setUsers] = useState([]);
const [projects, setProjects] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  useEffect(() => {

  setPage(1);

}, [search, filters]);

  const handleView = (task) => {
  setSelectedTask(task);
  setDetailsOpen(true);
};

const filteredTasks = tasks.filter((task) => {

 const matchesSearch =
  task.title
    ?.toLowerCase()
    .includes(search.toLowerCase()) ||

  (task.description || "")
  .toLowerCase()
  .includes(search.toLowerCase()) ||

  task.project?.title
    ?.toLowerCase()
    .includes(search.toLowerCase());

  const matchesStatus =
    !filters.status ||
    task.status === filters.status;

  const matchesPriority =
    !filters.priority ||
    task.priority === filters.priority;

  const matchesAssignee =
    !filters.assignedTo ||
    task.assignedTo?._id ===
      filters.assignedTo;

  const matchesProject =
    !filters.project ||
    task.project?._id ===
      filters.project;

  return (
    matchesSearch &&
    matchesStatus &&
    matchesPriority &&
    matchesAssignee &&
    matchesProject
  );

});

const totalPages = Math.ceil(
  filteredTasks.length / tasksPerPage
);

const paginatedTasks =
  filteredTasks.slice(
    (page - 1) * tasksPerPage,
    page * tasksPerPage
  );

  const loadTasks = async () => {
    try {

     const [
  taskData,
  userData,
  projectData,
] = await Promise.all([
  getTasks(),
  getUsers(),
  getProjects(),
]);

setTasks(taskData.tasks || []);
setUsers(userData.users || []);
setProjects(projectData.projects || []);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load tasks");

    } finally {

      setLoading(false);

    }
  };

  const handleCreate = async (task) => {
    try {

      await createTask(task);

      toast.success("Task Created Successfully");

      setOpen(false);

      loadTasks();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to create task"
      );

    }
  };

  const handleDelete = async (id) => {

    const ok = window.confirm(
      "Delete this task?"
    );

    if (!ok) return;

    try {

      await deleteTask(id);

      toast.success("Task Deleted Successfully");

      loadTasks();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Delete Failed"
      );

    }
  };

  if (loading) {
    return (
      <Loader text="Loading Tasks..." />
    );
  }

  return (
    <DashboardLayout>

      <TaskHeader
        search={search}
        setSearch={setSearch}
        totalTasks={filteredTasks.length}
        onCreate={() => {
          setSelectedTask(null);
          setOpen(true);
        }}
      />

       <TaskFilters

  filters={filters}

  setFilters={setFilters}

  users={users}

  projects={projects}

/>

      <Grid container spacing={3}>

        {filteredTasks.length > 0 ? (

          paginatedTasks.map((task) => (

            <Grid
              key={task._id}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >

              <TaskCard
                task={task}
                onView={handleView}
                onDelete={handleDelete}
                onEdit={(task) => {
                  setSelectedTask(task);
                  setOpen(true);
                }}
              />

            </Grid>

          ))

        ) : (

          <EmptyTasks />

        )}

      </Grid>

      {totalPages > 1 && (
  <Stack
    mt={4}
    alignItems="center"
  >
    <Pagination
      page={page}
      count={totalPages}
      color="primary"
      onChange={(e, value) =>
        setPage(value)
      }
    />
  </Stack>
)}

      <TaskDialog
        open={open}
        onClose={() => {
          setOpen(false);
          setSelectedTask(null);
        }}
        onCreate={handleCreate}
        task={selectedTask}
        loadTasks={loadTasks}
      />

      <TaskDetailsDialog
    open={detailsOpen}
    onClose={() => setDetailsOpen(false)}
    task={selectedTask}
/>

    </DashboardLayout>
  );
}

export default Tasks;