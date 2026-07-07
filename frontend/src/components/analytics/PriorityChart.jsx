import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { getTasks } from "../../api/taskApi";

function PriorityChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {

      const res = await getTasks();

      const tasks = res.tasks || [];

      setData([
        {
          priority: "High",
          tasks: tasks.filter(
            (task) => task.priority === "High"
          ).length,
        },
        {
          priority: "Medium",
          tasks: tasks.filter(
            (task) => task.priority === "Medium"
          ).length,
        },
        {
          priority: "Low",
          tasks: tasks.filter(
            (task) => task.priority === "Low"
          ).length,
        },
      ]);

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Card
      sx={{
        bgcolor: "background.paper",
        color: "#fff",
        borderRadius: 4,
        height: 420,
      }}
    >
      <CardContent>

        <Typography
          variant="h6"
          fontWeight="bold"
          mb={2}
        >
          Task Priority
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="priority" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar
              dataKey="tasks"
              fill="#00bfff"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>
        </ResponsiveContainer>

      </CardContent>
    </Card>
  );
}

export default PriorityChart;