import React from "react";
import { useNavigate } from "react-router-dom";
import "./Reports.css";


function Reports(){

    const navigate = useNavigate();


    return(

        <div className="reports-page">


            {/* Sidebar */}

            <div className="sidebar">

                <h2>🧠 NEURAHEALTH</h2>


                <button onClick={()=>navigate("/dashboard")}>
                    📊 Dashboard
                </button>


                <button onClick={()=>navigate("/patients")}>
                    👥 Patients
                </button>


                <button onClick={()=>navigate("/reports")}>
                    📈 Reports
                </button>


                <button onClick={()=>navigate("/insights")}>
                    🤖 AI Insights
                </button>


                <button onClick={()=>navigate("/alerts")}>
                    🔔 Alerts
                </button>


                <button onClick={()=>navigate("/settings")}>
                    ⚙ Settings
                </button>


            </div>





            {/* Main Content */}


            <div className="report-content">


                <div className="report-header">

                    <h1>Reports</h1>

                    <p>👩‍⚕️ Dr. Krithi Johnny</p>

                </div>





                {/* Report Cards */}


                <div className="report-cards">


                    <div className="report-card">

                        <h3>Total Reports</h3>

                        <h1>248</h1>

                        <p>Generated this month</p>

                    </div>



                    <div className="report-card">

                        <h3>Critical Patients</h3>

                        <h1>12</h1>

                        <p>Need immediate attention</p>

                    </div>



                    <div className="report-card">

                        <h3>AI Predictions</h3>

                        <h1>94.7%</h1>

                        <p>Accuracy rate</p>

                    </div>



                    <div className="report-card">

                        <h3>Recovery Rate</h3>

                        <h1>87%</h1>

                        <p>Patient improvement</p>

                    </div>



                </div>





                {/* Report Table */}


                <div className="report-table">


                    <h2>Patient Reports</h2>



                    <table>


                    <thead>

                    <tr>

                        <th>Report ID</th>
                        <th>Patient Name</th>
                        <th>Condition</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Action</th>

                    </tr>

                    </thead>



                    <tbody>


                    <tr>

                        <td>R1001</td>

                        <td>Rahul SM</td>

                        <td>Epilepsy</td>

                        <td>28-07-2026</td>

                        <td className="critical">
                            Critical
                        </td>

                        <td>
                            <button>
                                View
                            </button>
                        </td>

                    </tr>




                    <tr>

                        <td>R1002</td>

                        <td>Priya</td>

                        <td>Migraine</td>

                        <td>27-07-2026</td>

                        <td className="moderate">
                            Moderate
                        </td>

                        <td>
                            <button>
                                View
                            </button>
                        </td>

                    </tr>





                    <tr>

                        <td>R1003</td>

                        <td>Vikram</td>

                        <td>Parkinson's Disease</td>

                        <td>26-07-2026</td>

                        <td className="stable">
                            Stable
                        </td>

                        <td>
                            <button>
                                View
                            </button>
                        </td>

                    </tr>





                    <tr>

                        <td>R1004</td>

                        <td>Anitha</td>

                        <td>Stroke Recovery</td>

                        <td>25-07-2026</td>

                        <td className="stable">
                            Stable
                        </td>

                        <td>
                            <button>
                                View
                            </button>
                        </td>

                    </tr>


                    </tbody>


                    </table>


                </div>



            </div>


        </div>

    );

}


export default Reports;