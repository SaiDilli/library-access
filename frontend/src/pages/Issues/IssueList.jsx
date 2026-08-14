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
      <h2>Issue List</h2>

      {issues.length === 0 ? (
        <p>No issued books</p>
      ) : (
        issues.map((issue) => (
          <div key={issue.id}>
            <div key={issue.id}>
  <p>Issue ID: {issue.id}</p>

  <hr />
</div>
          </div>
        ))
      )}
    </div>
  );
}

export default IssueList;