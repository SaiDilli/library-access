import { useEffect, useState } from "react";

import { getDashboardStats } from "./dashboardService";

function DashboardStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data =
          await getDashboardStats();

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

  const totalBooks =
    stats.totalBooks || 0;

  const totalCategories =
    stats.totalCategories || 0;

  const issuedBooks =
    stats.issuedBooks || 0;

  const totalResources =
    stats.totalResources || 0;

  const maxValue = Math.max(
    totalBooks,
    totalCategories,
    issuedBooks,
    totalResources,
    1
  );

  return (
    <>
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>📚</h3>

          <h2>{totalBooks}</h2>

          <p>Total Books</p>
        </div>

        <div className="dashboard-card">
          <h3>📂</h3>

          <h2>
            {totalCategories}
          </h2>

          <p>Categories</p>
        </div>

        <div className="dashboard-card">
          <h3>📖</h3>

          <h2>{issuedBooks}</h2>

          <p>Issued Books</p>
        </div>

        <div className="dashboard-card">
          <h3>💻</h3>

          <h2>
            {totalResources}
          </h2>

          <p>Resources</p>
        </div>
      </div>

      <div className="analytics-container">
        <h2>
          Library Analytics
        </h2>

        <div className="chart-card">
          <div className="chart-item">
            <span>Books</span>

            <div className="chart-bar">
              <div
                className="chart-fill"
                style={{
                  width: `${
                    (totalBooks /
                      maxValue) *
                    100
                  }%`,
                }}
              ></div>
            </div>

            <span>
              {totalBooks}
            </span>
          </div>

          <div className="chart-item">
            <span>Categories</span>

            <div className="chart-bar">
              <div
                className="chart-fill"
                style={{
                  width: `${
                    (totalCategories /
                      maxValue) *
                    100
                  }%`,
                }}
              ></div>
            </div>

            <span>
              {totalCategories}
            </span>
          </div>

          <div className="chart-item">
            <span>Issued</span>

            <div className="chart-bar">
              <div
                className="chart-fill"
                style={{
                  width: `${
                    (issuedBooks /
                      maxValue) *
                    100
                  }%`,
                }}
              ></div>
            </div>

            <span>
              {issuedBooks}
            </span>
          </div>

          <div className="chart-item">
            <span>Resources</span>

            <div className="chart-bar">
              <div
                className="chart-fill"
                style={{
                  width: `${
                    (totalResources /
                      maxValue) *
                    100
                  }%`,
                }}
              ></div>
            </div>

            <span>
              {totalResources}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

export default DashboardStats;