import React from "react";
import { useNavigate } from "react-router-dom";
import "./Settings.css";

function Settings() {

    const navigate = useNavigate();

    return (

        <div className="settings-page">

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

            <div className="settings-content">

                <div className="header">

                    <h1>Settings</h1>

                    <p>👩‍⚕️ Dr. Krithi Johnny</p>

                </div>

                {/* Profile */}

                <div className="settings-card">

                    <h2>Profile Information</h2>

                    <div className="form-group">

                        <label>Full Name</label>

                        <input
                            type="text"
                            defaultValue="Dr. Krithi Johnny"
                        />

                    </div>

                    <div className="form-group">

                        <label>Email</label>

                        <input
                            type="email"
                            defaultValue="krithi.johnny@neurahealth.com"
                        />

                    </div>

                    <div className="form-group">

                        <label>Department</label>

                        <input
                            type="text"
                            defaultValue="Neurology"
                        />

                    </div>

                </div>

                {/* Notifications */}

                <div className="settings-card">

                    <h2>Notification Preferences</h2>

                    <div className="checkbox">

                        <input type="checkbox" defaultChecked />

                        <label>Email Notifications</label>

                    </div>

                    <div className="checkbox">

                        <input type="checkbox" defaultChecked />

                        <label>SMS Alerts</label>

                    </div>

                    <div className="checkbox">

                        <input type="checkbox" defaultChecked />

                        <label>Critical AI Alerts</label>

                    </div>

                </div>

                {/* Security */}

                <div className="settings-card">

                    <h2>Security</h2>

                    <div className="form-group">

                        <label>Current Password</label>

                        <input type="password" />

                    </div>

                    <div className="form-group">

                        <label>New Password</label>

                        <input type="password" />

                    </div>

                    <div className="form-group">

                        <label>Confirm Password</label>

                        <input type="password" />

                    </div>

                </div>

                {/* Preferences */}

                <div className="settings-card">

                    <h2>Application Preferences</h2>

                    <div className="checkbox">

                        <input type="checkbox" defaultChecked />

                        <label>Dark Mode</label>

                    </div>

                    <div className="checkbox">

                        <input type="checkbox" />

                        <label>Auto Refresh Dashboard</label>

                    </div>

                    <div className="checkbox">

                        <input type="checkbox" defaultChecked />

                        <label>Enable AI Recommendations</label>

                    </div>

                </div>

                <button className="save-btn">

                    Save Changes

                </button>

            </div>

        </div>

    );

}

export default Settings;