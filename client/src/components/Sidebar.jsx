import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <div className="sidebar">
      <h2> CareerSprint</h2>

      <nav>
        <Link to="/dashboard">Dashboard</Link>

        <Link to="/problems">Problems</Link>

        <Link to="/subjects">Subjects</Link>

        <Link to="/studylogs">Study Logs</Link>
      </nav>

      <button
        className="logout-sidebar"
        onClick={logoutHandler}
      >
        Logout
      </button>
    </div>
  );
}

export default Sidebar;