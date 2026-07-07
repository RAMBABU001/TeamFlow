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

function ProjectChart() {
  const [data, setData] = useState([]);

  useEffect(() => {
    loadChart();
  }, []);

  const loadChart = async () => {
    try {

      const res = await getTasks();

      const tasks = res.tasks || [];

      const projectMap = {};

      tasks.forEach((task) => {
        const project =
          task.project?.title || "Unknown";

        projectMap[project] =
          (projectMap[project] || 0) + 1;
      });

      const chartData = Object.keys(projectMap).map(
        (project) => ({
          project,
          tasks: projectMap[project],
        })
      );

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
      }}
    >
      <CardContent>

        <Typography
          variant="h6"
          fontWeight="bold"
          mb={2}
        >
          Tasks by Project
        </Typography>

        <ResponsiveContainer
          width="100%"
          height={350}
        >
          <BarChart data={data}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="project" />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Bar
              dataKey="tasks"
              fill="#7c3aed"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </CardContent>
    </Card>
  );
}

export default ProjectChart;