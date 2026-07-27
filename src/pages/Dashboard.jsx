import React from "react";
import "./Dashboard.css";
import Navbar from "../component/Navbar";
import Sidebar from "../component/Sidebar";

function Dashboard() {
  return (

    <div>

      <Navbar />

      <div className="dashboard-layout">

        <Sidebar />

        <div className="dashboard">

          <h1>Welcome to NEURAHEALTH 🏥</h1>

          <p>
            AI Powered Preventive Healthcare Dashboard
          </p>

          <div className="cards">

            <div className="card">
              <h3>Health Check</h3>
              <p>Analyze your health using AI.</p>
            </div>

            <div className="card">
              <h3>Medical Records</h3>
              <p>Manage your medical reports.</p>
            </div>

            <div className="card">
              <h3>AI Assistant</h3>
              <p>Get health suggestions.</p>
            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;