import { useEffect, useState } from "react";
import {
  Calendar,
  dateFnsLocalizer,
} from "react-big-calendar";

import "react-big-calendar/lib/css/react-big-calendar.css";

import {
  format,
  parse,
  startOfWeek,
  getDay,
} from "date-fns";

import enUS from "date-fns/locale/en-US";

import { Box, Typography } from "@mui/material";
import { getTasks } from "../../api/taskApi";

const locales = {
  "en-US": enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

function TaskCalendar() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    loadCalendar();
  }, []);

  const loadCalendar = async () => {
    try {
      const data = await getTasks();

      const calendarEvents = data.tasks.map((task) => ({
        id: task._id,
        title: task.title,
        start: task.dueDate
          ? new Date(task.dueDate)
          : new Date(),
        end: task.dueDate
          ? new Date(task.dueDate)
          : new Date(),
        resource: task,
      }));

      setEvents(calendarEvents);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Box>

      <Typography
        variant="h4"
        fontWeight="bold"
        mb={3}
      >
        Task Calendar
      </Typography>

      <Calendar
        localizer={localizer}
        events={events}
        startAccessor="start"
        endAccessor="end"
        style={{
          height: "80vh",
          background: "#fff",
          borderRadius: 16,
          padding: 10,
        }}
      />

    </Box>
  );
}

export default TaskCalendar;