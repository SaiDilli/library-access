import MainLayout from "../../layouts/MainLayout";
import DashboardStats from "./DashboardStats";

function Dashboard() {
  return (
    <MainLayout>
      <h1>Dashboard Page</h1>
      <DashboardStats />
    </MainLayout>
  );
}

export default Dashboard;