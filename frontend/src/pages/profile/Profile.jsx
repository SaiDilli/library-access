import { useContext, useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import { AuthContext } from "../../context/AuthContext";

import {
  getProfile,
  updateProfile,
} from "./ProfileService";

import { getIssues } from "../Issues/IssueService";

function Profile() {
  const { user } =
    useContext(AuthContext);

  const [profile, setProfile] =
    useState(null);

  const [issues, setIssues] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [editing, setEditing] =
    useState(false);

  const [name, setName] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [studentId, setStudentId] =
    useState("");

  const [message, setMessage] =
    useState("");

  useEffect(() => {
    const fetchData =
      async () => {
        if (!user) {
          setLoading(false);

          return;
        }

        try {
          const profileData =
            await getProfile(
              user.id
            );

          setProfile(profileData);

          setName(
            profileData.name ||
              ""
          );

          setDepartment(
            profileData.department ||
              ""
          );

          setStudentId(
            profileData.studentId ||
              ""
          );

          try {
            const issueData =
              await getIssues();

            setIssues(
              Array.isArray(
                issueData
              )
                ? issueData
                : issueData
                    .issues || []
            );
          } catch (error) {
            console.error(
              "Issue error:",
              error
            );

            setIssues([]);
          }
        } catch (error) {
          console.error(
            "Profile error:",
            error
          );
        } finally {
          setLoading(false);
        }
      };

    fetchData();
  }, [user]);

  const handleUpdate =
    async (event) => {
      event.preventDefault();

      try {
        const response =
          await updateProfile(
            user.id,
            {
              name,
              department,
              studentId,
            }
          );

        setProfile(
          response.user
        );

        setEditing(false);

        setMessage(
          "Profile updated successfully."
        );
      } catch (error) {
        console.error(error);

        setMessage(
          "Failed to update profile."
        );
      }
    };

  if (loading) {
    return (
      <MainLayout>
        <p>Loading...</p>
      </MainLayout>
    );
  }

  if (!profile) {
    return (
      <MainLayout>
        <p>
          Unable to load
          profile.
        </p>
      </MainLayout>
    );
  }

  const activeBooks =
    issues.filter(
      (issue) =>
        issue.status ===
        "ISSUED"
    ).length;

  const returnedBooks =
    issues.filter(
      (issue) =>
        issue.status ===
        "RETURNED"
    ).length;

  return (
    <MainLayout>
      <h1 className="page-title">
        My Profile
      </h1>

      {message && (
        <div className="notification">
          {message}
        </div>
      )}

      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            {profile.name
              ?.charAt(0)
              .toUpperCase()}
          </div>

          <div>
            <h2>
              {profile.name}
            </h2>

            <p>
              {profile.role}
            </p>
          </div>
        </div>

        {editing ? (
          <form
            className="profile-edit-form"
            onSubmit={
              handleUpdate
            }
          >
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(
                event
              ) =>
                setName(
                  event.target
                    .value
                )
              }
            />

            <input
              type="text"
              placeholder="Student ID"
              value={studentId}
              onChange={(
                event
              ) =>
                setStudentId(
                  event.target
                    .value
                )
              }
            />

            <input
              type="text"
              placeholder="Department"
              value={
                department
              }
              onChange={(
                event
              ) =>
                setDepartment(
                  event.target
                    .value
                )
              }
            />

            <div className="profile-actions">
              <button type="submit">
                Save
              </button>

              <button
                type="button"
                onClick={() =>
                  setEditing(
                    false
                  )
                }
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="profile-details">
              <p>
                <strong>
                  Email:
                </strong>{" "}
                {profile.email}
              </p>

              <p>
                <strong>
                  Student ID:
                </strong>{" "}
                {profile.studentId ||
                  "Not available"}
              </p>

              <p>
                <strong>
                  Department:
                </strong>{" "}
                {profile.department ||
                  "Not available"}
              </p>

              <p>
                <strong>
                  Role:
                </strong>{" "}
                {profile.role}
              </p>
            </div>

            <div className="profile-actions">
              <button
                onClick={() =>
                  setEditing(
                    true
                  )
                }
              >
                Edit Profile
              </button>
            </div>
          </>
        )}
      </div>

      <h2
        style={{
          marginTop: "40px",
        }}
      >
        Reading Activity
      </h2>

      <div className="book-stats">
        <div className="stat-card">
          <h3>
            {issues.length}
          </h3>

          <p>
            Total Borrowed
          </p>
        </div>

        <div className="stat-card">
          <h3>
            {activeBooks}
          </h3>

          <p>
            Currently Reading
          </p>
        </div>

        <div className="stat-card">
          <h3>
            {returnedBooks}
          </h3>

          <p>Returned</p>
        </div>
      </div>

      <div className="issue-grid">
        {issues.length === 0 ? (
          <div className="issue-card">
            <h3>
              No Reading
              Activity
            </h3>

            <p>
              Borrow a book to
              see your history.
            </p>
          </div>
        ) : (
          issues.map(
            (issue) => (
              <div
                key={
                  issue.id
                }
                className="issue-card"
              >
                <h3>
                  {issue.book
                    ?.title ||
                    "Book"}
                </h3>

                <p>
                  Status:{" "}
                  {
                    issue.status
                  }
                </p>

                {issue.dueDate && (
                  <p>
                    Due Date:{" "}
                    {new Date(
                      issue.dueDate
                    ).toLocaleDateString()}
                  </p>
                )}
              </div>
            )
          )
        )}
      </div>
    </MainLayout>
  );
}

export default Profile;