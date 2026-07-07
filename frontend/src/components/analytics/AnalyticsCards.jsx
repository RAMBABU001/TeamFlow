import { useEffect, useState } from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

import FolderIcon from "@mui/icons-material/Folder";
import TaskIcon from "@mui/icons-material/Task";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

import { getProjects } from "../../api/projectApi";
import { getTasks } from "../../api/taskApi";

function AnalyticsCards() {

  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      const [projectData, taskData] =
        await Promise.all([
          getProjects(),
          getTasks(),
        ]);
     
      setProjects(projectData.projects || []);
      setTasks(taskData.tasks || []);

    } catch (err) {

      console.log(err);

    }

  };

  const completed = tasks.filter(
    task => task.status === "Done"
  ).length;

  const inProgress = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  const highPriority = tasks.filter(
    task => task.priority === "High"
  ).length;

  const cards = [

    {
      title: "Projects",
      value: projects.length,
      icon: <FolderIcon fontSize="large" />,
      color: "#3b82f6",
    },

    {
      title: "Tasks",
      value: tasks.length,
      icon: <TaskIcon fontSize="large" />,
      color: "#8b5cf6",
    },

    {
      title: "Completed",
      value: completed,
      icon: <CheckCircleIcon fontSize="large" />,
      color: "#10b981",
    },

    {
      title: "In Progress",
      value: inProgress,
      icon: <TrendingUpIcon fontSize="large" />,
      color: "#f59e0b",
    },

    {
      title: "High Priority",
      value: highPriority,
      icon: <TaskIcon fontSize="large" />,
      color: "#ef4444",
    },

  ];

  return (

    <Grid container spacing={3}>

      {cards.map((card) => (

        <Grid
          key={card.title}
          size={{
            xs: 12,
            sm: 6,
            md: 4,
            lg: 2.4,
          }}
        >

          <Card
            sx={{
              bgcolor: "background.paper",
              color: "text.primary",
              borderRadius: 4,
              transition: ".3s",
              borderColor: "divider",

              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: `0 12px 28px ${card.color}55`,
              },
            }}
          >

            <CardContent>

              <Typography
                sx={{
                  color: card.color,
                }}
              >
                {card.icon}
              </Typography>

              <Typography
                mt={2}
                color="text.secondary"
              >
                {card.title}
              </Typography>

              <Typography
                variant="h3"
                fontWeight="bold"
              >
                {card.value}
              </Typography>

            </CardContent>

          </Card>

        </Grid>

      ))}

    </Grid>

  );

}

export default AnalyticsCards;