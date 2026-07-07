import DashboardLayout from "../layouts/DashboardLayout";
import AnalyticsCards from "../components/analytics/AnalyticsCards";
import StatusChart from "../components/analytics/StatusChart";
import PriorityChart from "../components/analytics/PriorityChart";
import ProjectChart from "../components/analytics/ProjectChart";

import { Grid } from "@mui/material";

function Analytics() {
  return (
    <DashboardLayout>

      <AnalyticsCards />

      <Grid container spacing={3} mt={2}>

        <Grid size={{ xs: 12, md: 6 }}>
          <StatusChart />
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <PriorityChart />
        </Grid>

        <Grid size={{ xs: 12 }}>
          <ProjectChart />
        </Grid>

      </Grid>

    </DashboardLayout>
  );
}

export default Analytics;