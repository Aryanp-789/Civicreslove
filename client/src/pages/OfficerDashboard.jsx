import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "../App.css";

const OfficerDashboard = () => {
  const [issues, setIssues] = useState([]);

 
  const loadIssues = async () => {
    try {
      const res = await API.get("/issues/my");
      setIssues(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadIssues();
  }, []);


  const updateStatus = async (id, status) => {
    try {
      await API.put(`/issues/${id}/status`, { status });
      loadIssues();
    } catch (err) {
      alert("Failed to update status");
    }
  };

  
  const isOverdue = (issue) => {
    if (issue.status === "RESOLVED") return false;

    const created = new Date(issue.createdAt);
    const now = new Date();
    const diffDays = Math.floor(
      (now - created) / (1000 * 60 * 60 * 24)
    );

    return diffDays > 3; 
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Officer Dashboard</h2>

        {/* STATS */}
        <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
          <div className="card">
            <h3>{issues.length}</h3>
            <p>Assigned</p>
          </div>

          <div className="card">
            <h3>{issues.filter(i => i.status === "IN_PROGRESS").length}</h3>
            <p>In Progress</p>
          </div>

          <div className="card">
            <h3>{issues.filter(i => i.status === "RESOLVED").length}</h3>
            <p>Resolved</p>
          </div>
        </div>

        {/* ISSUE LIST */}
        {issues.length === 0 && (
          <div className="card">
            <p>No issues assigned yet</p>
          </div>
        )}

        {issues.map(issue => (
          <div className="card" key={issue._id}>
            <h4>{issue.title}</h4>
            <p>{issue.description}</p>

            <p>
              <span className={`badge ${issue.status}`}>
                {issue.status}
              </span>

              {isOverdue(issue) && (
                <span style={{ marginLeft: 10, color: "#f87171" }}>
                  ⚠ Overdue
                </span>
              )}
            </p>

            {/* ACTION BUTTONS */}
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              {issue.status === "ASSIGNED" && (
                <button
                  onClick={() =>
                    updateStatus(issue._id, "IN_PROGRESS")
                  }
                >
                  Start Work
                </button>
              )}

              {issue.status === "IN_PROGRESS" && (
                <button
                  onClick={() =>
                    updateStatus(issue._id, "RESOLVED")
                  }
                >
                  Mark Resolved
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default OfficerDashboard;
