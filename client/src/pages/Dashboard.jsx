import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  const [stats, setStats] = useState({
    totalProblems: 0,
    solvedProblems: 0,
    totalSubjects: 0,
    averageProgress: 0,
    totalStudyHours: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Sidebar />

      <div className="content">
        <div className="dashboard">
          <h1> CareerSprint Dashboard</h1>

          <div className="stats">
            <div className="box">
              <h2>Total Problems</h2>
              <p>{stats.totalProblems}</p>
            </div>

            <div className="box">
              <h2>Solved Problems</h2>
              <p>{stats.solvedProblems}</p>
            </div>

            <div className="box">
              <h2>Subjects</h2>
              <p>{stats.totalSubjects}</p>
            </div>

            <div className="box">
              <h2>Study Hours</h2>
              <p>{stats.totalStudyHours}</p>
            </div>

            <div className="box">
              <h2>Progress</h2>
              <p>
                {Math.round(
                  stats.averageProgress
                )}
                %
              </p>
            </div>
          </div>

          <div className="nav-buttons">
            <Link to="/problems">
              <button>Problems</button>
            </Link>

            <Link to="/subjects">
              <button>Subjects</button>
            </Link>

            <Link to="/studylogs">
              <button>Study Logs</button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;