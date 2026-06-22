import React, { useState } from "react";
import API from "../services/api";

function ProblemForm({ fetchProblems }) {
  const [formData, setFormData] = useState({
    title: "",
    topic: "",
    difficulty: "Easy",
    platform: "LeetCode",
    status: "Solved",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/problems",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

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

  return (
    <div className="problem-form">
      <h2>Add Problem</h2>

      <form onSubmit={handleSubmit}>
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
    </div>
  );
}

export default ProblemForm;