import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCards from "../components/dashboard/DashboardCards";
import { getDashboardData } from "../api/dashboardApi";

function Dashboard() {

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {

    const fetchDashboard = async () => {
      try {

        const data = await getDashboardData();

        setDashboard(data.dashboard);

      } catch (err) {

        console.log(err);

      }
    };

    fetchDashboard();

  }, []);

  return (
    <DashboardLayout>

      <DashboardCards dashboard={dashboard} />

    </DashboardLayout>
  );
}

export default Dashboard;