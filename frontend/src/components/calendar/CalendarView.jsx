import { useEffect, useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import CalendarToolbar from "./CalendarToolbar";
import TaskEvent from "./TaskEvent";

import {
  Calendar,
  momentLocalizer,
} from "react-big-calendar";

import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { getCalendarTasks } from "../../api/calendarApi";

const localizer = momentLocalizer(moment);

function CalendarView() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const data = await getCalendarTasks();

      const calendarEvents = (data.tasks || [])
        .filter((task) => task.dueDate)
        .map((task) => ({
          id: task._id,
          title: task.title,
          start: new Date(task.dueDate),
          end: new Date(task.dueDate),
          priority: task.priority,
          status: task.status,
        }));

      setEvents(calendarEvents);
    } catch (err) {
      console.log(err);
    }
  };

  const eventStyleGetter = (event) => {
    let background = "#2563eb";

    if (event.priority === "High") {
      background = "#ef4444";
    } else if (event.priority === "Medium") {
      background = "#f59e0b";
    } else if (event.priority === "Low") {
      background = "#22c55e";
    }

    return {
      style: {
        background,
        color: "#fff",
        borderRadius: "8px",
        border: "none",
        padding: "2px 6px",
      },
    };
  };

  return (
    <>
      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Calendar
      </Typography>

      <Paper
        sx={{
          p: 2,
          borderRadius: 4,
          bgcolor: "background.paper",
          color: "#fff",
        }}
      >
        <Box
          sx={{
            height: "80vh",
            "& .rbc-calendar": {
              bgcolor: "background.paper",
              color: "#fff",
            },
            "& .rbc-toolbar button": {
              color: "#fff",
            },
            "& .rbc-off-range-bg": {
              background: "#1f2937",
            },
            "& .rbc-today": {
              background: "#172554",
            },
          }}
        >
          <Calendar
            localizer={localizer}
            events={events}
            startAccessor="start"
            endAccessor="end"
            popup
            views={[
              "month",
              "week",
              "day",
              "agenda",
            ]}
            eventPropGetter={eventStyleGetter}
            components={{
  toolbar: CalendarToolbar,
  event: TaskEvent,
}}
          />
        </Box>
      </Paper>
    </>
  );
}

export default CalendarView;