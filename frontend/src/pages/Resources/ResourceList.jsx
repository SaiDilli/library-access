import { useEffect, useState } from "react";
import { getResources } from "./ResourceService";

function ResourceList() {
  const [resources, setResources] =
    useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data =
          await getResources();

        setResources(
          data.resources || data || []
        );
      } catch (error) {
        console.error(error);
      }
    };

    fetchResources();
  }, []);

  return (
    <div>
      <h2>Digital Resources</h2>

      <div className="resource-grid">
        {resources.length === 0 ? (
          <p>No resources available</p>
        ) : (
          resources.map((resource) => (
            <div
              className="resource-card"
              key={resource.id}
            >
              <h3>{resource.title}</h3>

              <p>
                {resource.description}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ResourceList;