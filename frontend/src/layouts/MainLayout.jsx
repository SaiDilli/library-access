import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div className="app-layout">
      <Navbar />

      <div className="main-area">
        <div className="container">
          {children}
        </div>
      </div>
    </div>
  );
}

export default MainLayout;