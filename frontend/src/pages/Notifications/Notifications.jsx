import { useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import api from "../../services/api";

function Notifications() {
  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    const fetchNotifications =
      async () => {
        try {
          const [
            issuesResponse,
            reservationsResponse,
          ] = await Promise.all([
            api.get("/issues/my"),
            api.get(
              "/reservations/my"
            ),
          ]);

          const issueNotifications =
            (
              issuesResponse.data || []
            ).map((issue) => ({
              id: `issue-${issue.id}`,
              message:
                issue.status ===
                "ISSUED"
                  ? `${issue.book?.title} is currently issued to you.`
                  : `${issue.book?.title} has been returned.`,
            }));

          const reservationNotifications =
            (
              reservationsResponse.data ||
              []
            ).map(
              (reservation) => ({
                id: `reservation-${reservation.id}`,
                message: `${reservation.book?.title} reservation status: ${reservation.status}`,
              })
            );

          setNotifications([
            ...issueNotifications,
            ...reservationNotifications,
          ]);
        } catch (error) {
          console.error(error);
        }
      };

    fetchNotifications();
  }, []);

  return (
    <MainLayout>
      <h1 className="page-title">
        Notifications
      </h1>

      <div className="issue-grid">
        {notifications.length ===
        0 ? (
          <p>
            No notifications
            available.
          </p>
        ) : (
          notifications.map(
            (notification) => (
              <div
                key={
                  notification.id
                }
                className="issue-card"
              >
                <p>
                  🔔{" "}
                  {
                    notification.message
                  }
                </p>
              </div>
            )
          )
        )}
      </div>
    </MainLayout>
  );
}

export default Notifications;