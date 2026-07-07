import { Box, Typography } from "@mui/material";
import { Droppable } from "@hello-pangea/dnd";
import KanbanCard from "./KanbanCard";

function KanbanColumn({
  title,
  tasks,
  columnId,
}) {
  return (
    <Droppable droppableId={columnId}>
      {(provided) => (
        <Box
          ref={provided.innerRef}
          {...provided.droppableProps}
          sx={{
            minHeight: "75vh",
            bgcolor: "background.paper",
            borderRadius: 4,
            p: 2,
            borderColor: "divider",
          }}
        >
          <Typography
            variant="h6"
            fontWeight="bold"
            mb={3}
            textAlign="center"
          >
            {title}
          </Typography>

          {tasks.map((task, index) => (
            <KanbanCard
              key={task._id}
              task={task}
              index={index}
            />
          ))}

          {provided.placeholder}
        </Box>
      )}
    </Droppable>
  );
}

export default KanbanColumn;