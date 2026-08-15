import { useEffect, useState } from "react";

import {
  getIssues,
  returnBook,
} from "./IssueService";

function IssueList() {
  const [issues, setIssues] =
    useState([]);

  const [message, setMessage] =
    useState("");

  const fetchIssues = async () => {
    try {
      const data =
        await getIssues();

      setIssues(
        data.issues || data || []
      );
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, []);

  const handleReturn =
    async (issueId) => {
      try {
        await returnBook(issueId);

        setMessage(
          "Book returned successfully."
        );

        fetchIssues();
      } catch (error) {
        console.error(error);

        setMessage(
          error.response?.data
            ?.message ||
            "Failed to return book."
        );
      }
    };

  return (
    <div>
      <h2>Issued Books</h2>

      {message && (
        <div className="notification">
          {message}
        </div>
      )}

      <div className="issue-grid">
        {issues.length === 0 ? (
          <p>No issued books</p>
        ) : (
          issues.map((issue) => (
            <div
              className="issue-card"
              key={issue.id}
            >
              <h3>
                {issue.book?.title ||
                  `Issue #${issue.id}`}
              </h3>

              <p>
                Status:
                {" "}
                {issue.status}
              </p>

              <p>
                Due Date:
                {" "}
                {new Date(
                  issue.dueDate
                ).toLocaleDateString()}
              </p>

              {issue.returnDate && (
                <p>
                  Returned:
                  {" "}
                  {new Date(
                    issue.returnDate
                  ).toLocaleDateString()}
                </p>
              )}

              {issue.status ===
                "ISSUED" && (
                <button
                  onClick={() =>
                    handleReturn(
                      issue.id
                    )
                  }
                >
                  ↩️ Return Book
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default IssueList;