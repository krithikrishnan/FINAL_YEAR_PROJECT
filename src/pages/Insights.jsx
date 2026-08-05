import React from "react";
import { useNavigate } from "react-router-dom";
import "./Insights.css";

function Insights() {

  const navigate = useNavigate();

  return (
    <div className="insights-page">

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
      <div className="insights-content">

        <div className="header">
          <h1>AI Insights</h1>
          <p>👩‍⚕️ Dr. Krithi Johnny</p>
        </div>

        {/* Alert */}
        <div className="alert">
          ⚠ AI Alert: Patient P1042 (Rahul Sharma) has a 92% Health Urgency Index.
          <button>View Details</button>
        </div>

        {/* AI Cards */}
        <div className="cards">

          <div className="card">
            <h3>Heart Rate</h3>
            <h1>110 BPM</h1>
            <p>Predicted to stay high for the next 2 hours.</p>
          </div>

          <div className="card">
            <h3>Temperature</h3>
            <h1>38.5°C</h1>
            <p>Trending upward slightly.</p>
          </div>

          <div className="card">
            <h3>Oxygen Level</h3>
            <h1>96%</h1>
            <p>Stable and within safe range.</p>
          </div>

        </div>

        {/* Recommendations */}
        <div className="recommendation">

          <h2>AI Recommendations</h2>

          <ul>
            <li>Start hydration therapy immediately.</li>
            <li>Continue EEG monitoring every 15 minutes.</li>
            <li>Monitor heart rate continuously.</li>
            <li>Reassess patient after 30 minutes.</li>
            <li>Prepare ICU transfer if HUI exceeds 95%.</li>
          </ul>

        </div>

        {/* Predictions Table */}
        <div className="prediction-table">

          <h2>AI Prediction Summary</h2>

          <table>

            <thead>
              <tr>
                <th>Patient</th>
                <th>Risk Score</th>
                <th>Prediction</th>
                <th>Confidence</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>Rahul SM</td>
                <td>92%</td>
                <td>High Seizure Risk</td>
                <td>98%</td>
                <td className="critical">Critical</td>
              </tr>

              <tr>
                <td>Priya</td>
                <td>65%</td>
                <td>Migraine Episode</td>
                <td>90%</td>
                <td className="moderate">Moderate</td>
              </tr>

              <tr>
                <td>Vikram</td>
                <td>52%</td>
                <td>Stable</td>
                <td>87%</td>
                <td className="stable">Stable</td>
              </tr>

              <tr>
                <td>Anitha</td>
                <td>40%</td>
                <td>Recovering</td>
                <td>91%</td>
                <td className="stable">Stable</td>
              </tr>

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Insights;