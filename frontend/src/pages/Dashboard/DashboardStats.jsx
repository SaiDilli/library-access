import { useEffect, useState } from "react";
import { getDashboardStats } from "./dashboardService";

function DashboardStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        console.log(data);
        setStats(data);

        setStats(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchStats();
  }, []);
  if (!stats) {
  return <p>Loading...</p>;
}

return (
  <div>
    <h3>Total Books: {stats.totalBooks}</h3>

    <h3>Total Categories: {stats.totalCategories}</h3>

    <h3>Issued Books: {stats.issuedBooks}</h3>

    <h3>Digital Resources: {stats.totalResources}</h3>
  </div>
);
}

export default DashboardStats;