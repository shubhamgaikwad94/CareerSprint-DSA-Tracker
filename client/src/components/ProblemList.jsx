import React from "react";
import API from "../services/api";

function ProblemList({
  problems,
  fetchProblems,
}) {
  const deleteProblem = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(
        `/problems/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchProblems();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="problem-list">
      <h2>Your Problems</h2>

      {problems.map((problem) => (
        <div
          key={problem._id}
          className="problem-card"
        >
          <h3>{problem.title}</h3>

          <p>
            Topic: {problem.topic}
          </p>

          <p>
            Difficulty:
            {problem.difficulty}
          </p>

          <button
            onClick={() =>
              deleteProblem(problem._id)
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ProblemList;