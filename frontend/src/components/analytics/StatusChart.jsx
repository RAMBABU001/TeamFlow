import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import { getTasks } from "../../api/taskApi";

const COLORS = [
  "#3b82f6",
  "#f59e0b",
  "#8b5cf6",
  "#10b981",
];

function StatusChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const res = await getTasks();

      const tasks = res.tasks || [];

      const chartData = [
        {
          name: "Todo",
          value: tasks.filter(
            (task) => task.status === "Todo"
          ).length,
        },
        {
          name: "In Progress",
          value: tasks.filter(
            (task) =>
              task.status === "In Progress"
          ).length,
        },
        {
          name: "Review",
          value: tasks.filter(
            (task) => task.status === "Review"
          ).length,
        },
        {
          name: "Done",
          value: tasks.filter(
            (task) => task.status === "Done"
          ).length,
        },
      ];

      setData(chartData);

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
          Task Status
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={320}
        >
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              outerRadius={110}
              label
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[
                      index % COLORS.length
                    ]
                  }
                />
              ))}
            </Pie>

            <Tooltip />

            <Legend />

          </PieChart>
        </ResponsiveContainer>

      </CardContent>
    </Card>
  );
}

export default StatusChart;