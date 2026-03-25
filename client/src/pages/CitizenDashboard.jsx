import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "../App.css";

const CitizenDashboard = () => {
  const [issues, setIssues] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [showResolved, setShowResolved] = useState(false);


  const loadIssues = async () => {
    try {
      const res = await API.get("/issues/my");
      setIssues(res.data);
    } catch (err) {
      console.log("Error loading issues", err);
    }
  };

  useEffect(() => {
    loadIssues();
  }, []);


  const submitIssue = async () => {
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      await API.post("/issues", {
        title,
        description,
        category: "GARBAGE",
        priority: "MEDIUM"
      });

      setTitle("");
      setDescription("");
      loadIssues();
      alert("Issue submitted");
    } catch (err) {
      alert("Failed to submit issue");
    }
  };


  const getResolutionTime = (issue) => {
    if (issue.status !== "RESOLVED") return null;

    const created = new Date(issue.createdAt);
    const updated = new Date(issue.updatedAt);

    const diffMs = updated - created;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHrs / 24);

    if (diffDays > 0) {
      return `${diffDays} day${diffDays > 1 ? "s" : ""}`;
    }
    return `${diffHrs} hour${diffHrs > 1 ? "s" : ""}`;
  };

  
  const sortedIssues = [...issues].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );

 
  const visibleIssues = sortedIssues.filter(issue =>
    showResolved ? true : issue.status !== "RESOLVED"
  );

 
  const IssueTimeline = ({ status }) => {
    const steps = ["OPEN", "ASSIGNED", "IN_PROGRESS", "RESOLVED"];
    const currentIndex = steps.indexOf(status);

    return (
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 12,
          fontSize: 12,
          alignItems: "center"
        }}
      >
        {steps.map((step, index) => (
          <div
            key={step}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              opacity: index <= currentIndex ? 1 : 0.4
            }}
          >
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                background:
                  index <= currentIndex ? "#22c55e" : "#475569"
              }}
            />
            <span>{step.replace("_", " ")}</span>
            {index < steps.length - 1 && (
              <span style={{ marginLeft: 6 }}>→</span>
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <>
      <Navbar />

      <div className="container" >
        <h2>Citizen Dashboard</h2>

        {/* STATS */}
        <div style={{ display: "flex", gap: 20, marginBottom: 20 }}>
          <div className="card">
            <h3>{issues.length}</h3>
            <p>Total Issues</p>
          </div>

          <div className="card">
            <h3>{issues.filter(i => i.status === "RESOLVED").length}</h3>
            <p>Solved</p>
          </div>

          <div className="card">
            <h3>{issues.filter(i => i.status === "IN_PROGRESS").length}</h3>
            <p>In Progress</p>
          </div>
        </div>

        {/* CREATE ISSUE */}
        <div className="card">
          <h3>Raise New Issue</h3>

          <input
            type="text"
            placeholder="Issue title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            style={{ height: 80, width: "100%", marginTop: 10 }}
            placeholder="Issue description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button onClick={submitIssue} style={{ marginTop: 10 }}>
            Submit Issue
          </button>

          {/* 🔹 TOGGLE */}
          <div style={{ marginTop: 16 }}>
            <label style={{ fontSize: 13, opacity: 0.8 }}>
              <input
                type="checkbox"
                checked={showResolved}
                onChange={() => setShowResolved(!showResolved)}
                style={{ marginRight: 6 }}
              />
              Show resolved issues
            </label>
          </div>
        </div>

        {/* ISSUE LIST */}
        {visibleIssues.length === 0 ? (
          <div
            className="card"
            style={{
              textAlign: "center",
              padding: 30,
              marginTop: 30,
              opacity: 0.9
            }}
          >
            <h3>🎉 All Clear!</h3>
            <p style={{ marginTop: 8 }}>
              No civic issues to display.
            </p>
          </div>
        ) : (
          visibleIssues.map((issue) => (
            <div className="card" key={issue._id}>
              <h4>{issue.title}</h4>
              <p>{issue.description}</p>

              <span className={`badge ${issue.status}`}>
                {issue.status}
              </span>

              <IssueTimeline status={issue.status} />

              {issue.status === "RESOLVED" && (
                <p style={{ marginTop: 10, fontSize: 13, opacity: 0.8 }}>
                  ⏱ Resolved in: <b>{getResolutionTime(issue)}</b>
                </p>
              )}
            </div>
          ))
        )}
      </div>

      {/* CIVIC PURPOSE LINE */}
      <div
        style={{
          marginTop: 50,
          textAlign: "center",
          opacity: 0.75
        }}
      >
        <p style={{ fontSize: 14 }}>
          “Technology should serve citizens first.”
        </p>
        <p style={{ fontSize: 12, marginTop: 6 }}>
          CivicResolve — empowering transparent civic governance.
        </p>
      </div>
    </>
  );
};

export default CitizenDashboard;
