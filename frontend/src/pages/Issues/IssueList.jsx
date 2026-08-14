import { useEffect, useState } from "react";
import { getIssues } from "./IssueService";

function IssueList() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    const fetchIssues = async () => {
      try {
        const data = await getIssues();

        setIssues(data.issues || data || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchIssues();
  }, []);

  return (
    <div>
      <h2>Issued Books</h2>

      <div className="issue-grid">
        {issues.length === 0 ? (
          <p>No issued books</p>
        ) : (
          issues.map((issue) => (
            <div
              className="issue-card"
              key={issue.id}
            >
              <h3>Issue #{issue.id}</h3>

              <p>
                Status:
                {" "}
                {issue.status || "Issued"}
              </p>

              {issue.book && (
                <p>
                  Book:
                  {" "}
                  {issue.book.title}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default IssueList;