import MainLayout from "../../layouts/MainLayout";

import DashboardStats from "./DashboardStats";

function Dashboard() {
  return (
    <MainLayout>
      <h1 className="page-title">
        Dashboard
      </h1>

      <DashboardStats />
    </MainLayout>
  );
}

export default Dashboard;