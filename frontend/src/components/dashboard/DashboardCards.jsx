import { Card, CardContent, Typography, Grid } from "@mui/material";
import Loader from "../ui/Loader";

function DashboardCards({ dashboard }) {

  if (!dashboard) {
    return <Loader text="Loading Dashboard..." />;
  }

  const cards = [
    {
      title: "Projects",
      value: dashboard.totalProjects,
    },
    {
      title: "Tasks",
      value: dashboard.totalTasks,
    },
    {
      title: "Completed",
      value: dashboard.completedTasks,
    },
    {
      title: "Pending",
      value: dashboard.pendingTasks,
    },
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid
          key={card.title}
          size={{ xs: 12, md: 3 }}
        >
          <Card
            sx={{
              bgcolor: "background.paper",
              color:"text.primary",
              borderRadius: 4,
            }}
          >
            <CardContent>
              <Typography color="text.secondary">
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

export default DashboardCards;