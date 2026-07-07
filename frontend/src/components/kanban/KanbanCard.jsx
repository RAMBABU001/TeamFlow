import {
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
} from "@mui/material";

import { Draggable } from "@hello-pangea/dnd";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

function KanbanCard({ task, index }) {
  return (
    <Draggable
      draggableId={task._id}
      index={index}
    >
      {(provided, snapshot) => (
        <Card
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          sx={{
            mb: 2,
            borderRadius: 3,
            bgcolor: snapshot.isDragging
              ? "#1e3a8a"
              : "#1f2937",
            color: "#fff",
            cursor: "grab",
            transition: ".25s",

            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow:
                "0 8px 20px rgba(0,191,255,.25)",
            },
          }}
        >
          <CardContent>

            <Typography
              variant="h6"
              fontWeight="bold"
            >
              {task.title}
            </Typography>

            <Typography
              color="text.secondary"
              mt={1}
              sx={{
                minHeight: 40,
              }}
            >
              {task.description || "No Description"}
            </Typography>

            <Stack
              direction="row"
              justifyContent="space-between"
              mt={2}
            >

              <Chip
                label={task.priority}
                color={
                  task.priority === "High"
                    ? "error"
                    : task.priority === "Medium"
                    ? "warning"
                    : "success"
                }
              />

              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
              >

                <CalendarMonthIcon
                  fontSize="small"
                />

                <Typography
                  variant="caption"
                >
                  {task.dueDate
                    ? new Date(
                        task.dueDate
                      ).toLocaleDateString()
                    : "--"}
                </Typography>

              </Stack>

            </Stack>

          </CardContent>
        </Card>
      )}
    </Draggable>
  );
}

export default KanbanCard;