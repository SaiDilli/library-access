import MainLayout from "../../layouts/MainLayout";
import IssueList from "./IssueList";

function Issues() {
  return (
    <MainLayout>
      <h1>Issues Page</h1>

      <IssueList />
    </MainLayout>
  );
}

export default Issues;