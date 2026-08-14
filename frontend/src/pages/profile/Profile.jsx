import { useContext, useEffect, useState } from "react";

import MainLayout from "../../layouts/MainLayout";

import { AuthContext } from "../../context/AuthContext";

import {
  getProfile,
  updateProfile,
} from "./ProfileService";

function Profile() {
  const { user } = useContext(AuthContext);

  const [profile, setProfile] =
    useState(null);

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
    const fetchProfile =
      async () => {
        try {
          if (!user?.id) {
            return;
          }

          const data =
            await getProfile(
              user.id
            );

          setProfile(data);

          setName(data.name || "");

          setDepartment(
            data.department || ""
          );

          setStudentId(
            data.studentId || ""
          );
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    fetchProfile();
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
          Unable to load profile.
        </p>
      </MainLayout>
    );
  }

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
              <button
                type="submit"
              >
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
                {
                  profile.email
                }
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
                {
                  profile.role
                }
              </p>
            </div>

            <button
              onClick={() =>
                setEditing(
                  true
                )
              }
            >
              Edit Profile
            </button>
          </>
        )}
      </div>
    </MainLayout>
  );
}

export default Profile;