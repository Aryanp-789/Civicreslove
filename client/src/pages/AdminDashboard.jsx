import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import "../App.css";

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
} from "chart.js";
import { Pie, Bar } from "react-chartjs-2";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement
);

const AdminDashboard = () => {
  const [issues, setIssues] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [selectedOfficer, setSelectedOfficer] = useState({});
  const [loading, setLoading] = useState(false);

  /* ================= LOAD DATA ================= */
  const loadIssues = async () => {
    try {
      setLoading(true);
      const res = await API.get("/issues");
      setIssues(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadOfficers = async () => {
    try {
      const res = await API.get("/auth/officers");
      setOfficers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadIssues();
    loadOfficers();
  }, []);

  /* ================= ASSIGN OFFICER ================= */
  const assignOfficer = async (issueId) => {
    const officerId = selectedOfficer[issueId];
    if (!officerId) return alert("Select officer first");

    try {
      await API.put(`/issues/${issueId}/assign`, { officerId });
      loadIssues();
    } catch {
      alert("Assignment failed");
    }
  };

  /* ================= COUNTS ================= */
  const statusCount = {
    OPEN: issues.filter(i => i.status === "OPEN").length,
    ASSIGNED: issues.filter(i => i.status === "ASSIGNED").length,
    IN_PROGRESS: issues.filter(i => i.status === "IN_PROGRESS").length,
    RESOLVED: issues.filter(i => i.status === "RESOLVED").length
  };

  const categoryCount = {
    GARBAGE: issues.filter(i => i.category === "GARBAGE").length,
    WATER: issues.filter(i => i.category === "WATER").length,
    ROAD: issues.filter(i => i.category === "ROAD").length
  };

  /* ================= CHART DATA ================= */
  const statusChart = {
    labels: Object.keys(statusCount),
    datasets: [
      {
        data: Object.values(statusCount),
        backgroundColor: ["#64748b", "#f59e0b", "#38bdf8", "#22c55e"]
      }
    ]
  };

  const categoryChart = {
    labels: Object.keys(categoryCount),
    datasets: [
      {
        label: "Issues",
        data: Object.values(categoryCount),
        backgroundColor: "#38bdf8"
      }
    ]
  };

  return (
    <>
      <Navbar />

      <div className="container">
        {/* HEADER */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Admin Dashboard</h2>
          <button onClick={loadIssues} disabled={loading}>
            {loading ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {/* KPI CARDS */}
        <div style={{ display: "flex", gap: 20, margin: "25px 0" }}>
          <div className="card stat-card">
            <h3>{issues.length}</h3>
            <p>Total Issues</p>
          </div>
          <div className="card stat-card">
            <h3>{statusCount.RESOLVED}</h3>
            <p>Resolved</p>
          </div>
          <div className="card stat-card">
            <h3>{statusCount.IN_PROGRESS}</h3>
            <p>In Progress</p>
          </div>
          <div className="card stat-card">
            <h3>{statusCount.OPEN}</h3>
            <p>Open</p>
          </div>
        </div>

        {/* CHARTS */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 30 }}>
          <div className="card">
            <h3>Issues by Status</h3>
            <Pie data={statusChart} />
          </div>
          <div className="card">
            <h3>Issues by Category</h3>
            <Bar data={categoryChart} />
          </div>
        </div>

        {/* ISSUE TABLE */}
        <h3 style={{ marginTop: 40 }}>All Issues</h3>

        <div className="card" style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ textAlign: "left", opacity: 0.8 }}>
                <th>Title</th>
                <th>Category</th>
                <th>Status</th>
                <th>Citizen</th>
                <th>Officer</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {issues.map(issue => (
                <tr key={issue._id} style={{ borderTop: "1px solid rgba(148,163,184,0.15)" }}>
                  <td>{issue.title}</td>
                  <td>{issue.category}</td>
                  <td>
                    <span className={`badge ${issue.status}`}>
                      {issue.status}
                    </span>
                  </td>
                  <td>{issue.createdBy?.name || "N/A"}</td>
                  <td>{issue.assignedTo?.name || "-"}</td>
                  <td>
                    {issue.status === "OPEN" ? (
                      <>
                        <select
                          value={selectedOfficer[issue._id] || ""}
                          onChange={(e) =>
                            setSelectedOfficer({
                              ...selectedOfficer,
                              [issue._id]: e.target.value
                            })
                          }
                        >
                          <option value="">Select</option>
                          {officers.map(off => (
                            <option key={off._id} value={off._id}>
                              {off.name}
                            </option>
                          ))}
                        </select>

                        <button
                          style={{ marginLeft: 8 }}
                          onClick={() => assignOfficer(issue._id)}
                        >
                          Assign
                        </button>
                      </>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {issues.length === 0 && (
            <p style={{ marginTop: 10, opacity: 0.7 }}>
              No issues found
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
