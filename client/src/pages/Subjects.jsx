import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Subjects() {
  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    subject: "",
    progress: 0,
  });

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/subjects", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setSubjects(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addSubject = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post("/subjects", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFormData({
        subject: "",
        progress: 0,
      });

      fetchSubjects();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Sidebar />

      <div className="content">
        <div className="page">
          <h1> Subject Tracker</h1>

          <form
            onSubmit={addSubject}
            className="form"
          >
            <input
              type="text"
              placeholder="Subject Name"
              value={formData.subject}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  subject: e.target.value,
                })
              }
              required
            />

            <input
              type="number"
              placeholder="Progress %"
              value={formData.progress}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  progress: e.target.value,
                })
              }
              required
            />

            <button type="submit">
              Add Subject
            </button>
          </form>

          {subjects.map((subject) => (
            <div
              key={subject._id}
              className="card"
            >
              <h3>{subject.subject}</h3>

              <p>
                Progress:
                {subject.progress}%
              </p>

              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{
                    width: `${subject.progress}%`,
                  }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export default Subjects;