import { useEffect, useState } from "react";
import { Grid, Typography } from "@mui/material";
import { DragDropContext } from "@hello-pangea/dnd";

import KanbanColumn from "./KanbanColumn";
import {
  getTasks,
  updateTaskStatus,
} from "../../api/taskApi";

function KanbanBoard() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data.tasks || []);
    } catch (err) {
      console.log(err);
    }
  };

  const todo = tasks.filter(
    (task) => task.status === "Todo"
  );

  const progress = tasks.filter(
    (task) => task.status === "In Progress"
  );

  const review = tasks.filter(
    (task) => task.status === "Review"
  );

  const done = tasks.filter(
    (task) => task.status === "Done"
  );

  const onDragEnd = async (result) => {

  if (!result.destination) return;

  const taskId = result.draggableId;

  const newStatus = result.destination.droppableId;

  try {

    await updateTaskStatus(taskId, newStatus);

    loadTasks();

  } catch (err) {

    console.log(err);

  }

};

  return (
    <DragDropContext onDragEnd={onDragEnd}>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={4}
      >
        Kanban Board
      </Typography>

      <Grid container spacing={3}>

        <Grid size={{ xs: 12, md: 3 }}>
          <KanbanColumn
            title="Todo"
            tasks={todo}
            columnId="Todo"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <KanbanColumn
            title="In Progress"
            tasks={progress}
            columnId="In Progress"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <KanbanColumn
            title="Review"
            tasks={review}
            columnId="Review"
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <KanbanColumn
            title="Done"
            tasks={done}
            columnId="Done"
          />
        </Grid>

      </Grid>

    </DragDropContext>
  );
}

export default KanbanBoard;