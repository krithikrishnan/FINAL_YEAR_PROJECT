import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">

      {/* Sidebar */}
      <div className="sidebar">
        <h2>🧠 NEURAHEALTH</h2>

        <button onClick={() => navigate("/dashboard")}>📊 Dashboard</button>
        <button onClick={() => navigate("/patients")}>👥 Patients</button>
        <button onClick={() => navigate("/reports")}>📈 Reports</button>
        <button onClick={() => navigate("/insights")}>🤖 AI Insights</button>
        <button onClick={() => navigate("/alerts")}>🔔 Alerts</button>
        <button onClick={() => navigate("/settings")}>⚙ Settings</button>
      </div>

      {/* Main Content */}
      <div className="content">

        <div className="header">
          <h1>Dashboard</h1>
          <h3>👩‍⚕️ Dr. Krithi Jhonny</h3>
        </div>

        <div className="alert">
          ⚠ Critical Alert: Patient #P-1042 (Rahul Sharma) requires immediate
          attention. HUI: 92%
          <button>View Details</button>
        </div>

        <div className="cards">

          <div className="card">
            <h3>Total Patients</h3>
            <h1>142</h1>
            <p>+8% from last month</p>
          </div>

          <div className="card">
            <h3>Critical Cases</h3>
            <h1>12</h1>
            <p>Require immediate attention</p>
          </div>

          <div className="card">
            <h3>Avg. Response Time</h3>
            <h1>4.2 min</h1>
            <p>Improved by 23% with AI</p>
          </div>

          <div className="card">
            <h3>AI Accuracy</h3>
            <h1>94.7%</h1>
            <p>Health Urgency Index Prediction</p>
          </div>

        </div>

        <div className="table-container">

          <h2>Recent Patient Updates</h2>

          <table>

            <thead>

              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Condition</th>
                <th>HUI</th>
                <th>Status</th>
                <th>Action</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>P-1042</td>
                <td>Rahul Sharma</td>
                <td>68</td>
                <td>Epilepsy</td>
                <td>92%</td>
                <td className="critical">Critical</td>
                <td>
                  <button>View Details</button>
                </td>
              </tr>

              <tr>
                <td>P-1038</td>
                <td>Priya Patel</td>
                <td>45</td>
                <td>Migraine</td>
                <td>65%</td>
                <td className="moderate">Moderate</td>
                <td>
                  <button>View Details</button>
                </td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>
    </div>
  );
}

export default Dashboard;