import React from "react";
import { useNavigate } from "react-router-dom";
import "./Alerts.css";

function Alerts() {

    const navigate = useNavigate();

    return (

        <div className="alerts-page">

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

            <div className="alerts-content">

                <div className="header">

                    <h1>Alert Management</h1>

                    <p>👩‍⚕️ Dr. Krithi Johnny</p>

                </div>

                <div className="critical-banner">

                    🚨 Critical Alert: Patient P1042 (Rahul Sharma) requires immediate attention. HUI Score: 92%.

                </div>

                {/* Summary Cards */}

                <div className="cards">

                    <div className="card">
                        <h3>Total Alerts</h3>
                        <h1>28</h1>
                    </div>

                    <div className="card critical-card">
                        <h3>Critical Alerts</h3>
                        <h1>8</h1>
                    </div>

                    <div className="card warning-card">
                        <h3>Moderate Alerts</h3>
                        <h1>12</h1>
                    </div>

                    <div className="card success-card">
                        <h3>Resolved Alerts</h3>
                        <h1>18</h1>
                    </div>

                </div>

                {/* Alert Table */}

                <div className="table-container">

                    <h2>Recent Alerts</h2>

                    <table>

                        <thead>

                            <tr>
                                <th>Alert ID</th>
                                <th>Patient</th>
                                <th>Condition</th>
                                <th>Priority</th>
                                <th>Time</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>

                        </thead>

                        <tbody>

                            <tr>
                                <td>A1001</td>
                                <td>Rahul SM</td>
                                <td>Epileptic Seizure</td>
                                <td className="critical">Critical</td>
                                <td>10:15 AM</td>
                                <td>Open</td>
                                <td><button>Acknowledge</button></td>
                            </tr>

                            <tr>
                                <td>A1002</td>
                                <td>Meera</td>
                                <td>Brain Tumor</td>
                                <td className="critical">Critical</td>
                                <td>09:45 AM</td>
                                <td>Open</td>
                                <td><button>Acknowledge</button></td>
                            </tr>

                            <tr>
                                <td>A1003</td>
                                <td>Priya</td>
                                <td>Migraine</td>
                                <td className="moderate">Moderate</td>
                                <td>09:20 AM</td>
                                <td>Monitoring</td>
                                <td><button>View</button></td>
                            </tr>

                            <tr>
                                <td>A1004</td>
                                <td>Vikram</td>
                                <td>Parkinson's Disease</td>
                                <td className="moderate">Moderate</td>
                                <td>08:55 AM</td>
                                <td>Monitoring</td>
                                <td><button>View</button></td>
                            </tr>

                            <tr>
                                <td>A1005</td>
                                <td>Anitha</td>
                                <td>Stroke Recovery</td>
                                <td className="stable">Low</td>
                                <td>08:20 AM</td>
                                <td>Resolved</td>
                                <td><button>Closed</button></td>
                            </tr>

                        </tbody>

                    </table>

                </div>

            </div>

        </div>

    );

}

export default Alerts;