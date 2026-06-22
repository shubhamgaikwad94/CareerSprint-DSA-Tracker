import React, { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";

function Problems() {
  const [problems, setProblems] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    topic: "",
    difficulty: "Easy",
    platform: "LeetCode",
    status: "Solved",
  });

  useEffect(() => {
    fetchProblems();
  }, []);

  const fetchProblems = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/problems", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProblems(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addProblem = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post("/problems", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFormData({
        title: "",
        topic: "",
        difficulty: "Easy",
        platform: "LeetCode",
        status: "Solved",
      });

      fetchProblems();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteProblem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/problems/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchProblems();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredProblems = problems.filter(
    (problem) =>
      problem.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      problem.topic
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <>
      <Sidebar />

      <div className="content">
        <div className="page">
          <h1> DSA Problems</h1>

          <form
            onSubmit={addProblem}
            className="form"
          >
            <input
              type="text"
              name="title"
              placeholder="Problem Name"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="topic"
              placeholder="Topic"
              value={formData.topic}
              onChange={handleChange}
              required
            />

            <select
              name="difficulty"
              value={formData.difficulty}
              onChange={handleChange}
            >
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>

            <button type="submit">
              Add Problem
            </button>
          </form>

          <input
            type="text"
            placeholder="Search Problems..."
            className="search-box"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {filteredProblems.map((problem) => (
            <div
              key={problem._id}
              className="card"
            >
              <h3>{problem.title}</h3>

              <p>
                Topic: {problem.topic}
              </p>

              <span
                className={`badge ${problem.difficulty.toLowerCase()}`}
              >
                {problem.difficulty}
              </span>

              <br />

              <button
                className="delete-btn"
                onClick={() =>
                  deleteProblem(problem._id)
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

export default Problems;