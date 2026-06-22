import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function StudyLogs() {
  const [logs, setLogs] = useState([]);

  const [formData, setFormData] = useState({
    hours: "",
    topic: "",
    notes: "",
  });

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get(
        "/studylogs",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLogs(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addLog = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/studylogs",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setFormData({
        hours: "",
        topic: "",
        notes: "",
      });

      fetchLogs();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteLog = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(
        `/studylogs/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchLogs();
    } catch (error) {
      console.log(error);
    }
  };

  const totalHours = logs.reduce(
    (sum, log) => sum + Number(log.hours),
    0
  );

  return (
    <>
      <Sidebar />

      <div className="content">
        <div className="page">
          <h1> Study Logs</h1>

          <div className="hours-card">
            Total Study Hours:
            <span> {totalHours}</span>
          </div>

          <form
            onSubmit={addLog}
            className="form"
          >
            <input
              type="number"
              placeholder="Hours"
              value={formData.hours}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  hours: e.target.value,
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Topic"
              value={formData.topic}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  topic: e.target.value,
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Notes"
              value={formData.notes}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  notes: e.target.value,
                })
              }
            />

            <button type="submit">
              Add Log
            </button>
          </form>

          {logs.map((log) => (
            <div
              key={log._id}
              className="timeline-card"
            >
              <h3>{log.topic}</h3>

              <p>
                ⏱ Hours:
                {log.hours}
              </p>

              <p>{log.notes}</p>

              <p>
                {" "}
                {new Date(
                  log.createdAt
                ).toLocaleDateString()}
              </p>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteLog(log._id)
                }
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default StudyLogs;