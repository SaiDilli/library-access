import { useEffect, useState } from "react";
import { getResources } from "./ResourceService";

function ResourceList() {
  const [resources, setResources] = useState([]);

  useEffect(() => {
    const fetchResources = async () => {
      try {
        const data = await getResources();

        setResources(data.resources || data || []);
      } catch (error) {
        console.error(error);
      }
    };

    fetchResources();
  }, []);

  return (
    <div>
      <h2>Digital Resources</h2>

      {resources.length === 0 ? (
        <p>No resources available</p>
      ) : (
        resources.map((resource) => (
          <div key={resource.id}>
            <p>{resource.title}</p>
            <p>{resource.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default ResourceList;