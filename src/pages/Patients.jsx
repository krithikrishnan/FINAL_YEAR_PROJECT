import React from "react";
import { useNavigate } from "react-router-dom";
import "./Patients.css";

function Patients() {

    const navigate = useNavigate();

    return (

        <div className="dashboard">

            <div className="sidebar">

                <h2>🧠 NEURAHEALTH</h2>

                <button onClick={() => navigate("/dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => navigate("/patients")}>
                    Patients
                </button>

                <button onClick={() => navigate("/reports")}>
                    Reports
                </button>

                <button onClick={() => navigate("/insights")}>
                    AI Insights
                </button>

                <button onClick={() => navigate("/alerts")}>
                    Alerts
                </button>

                <button onClick={() => navigate("/settings")}>
                    Settings
                </button>

            </div>

            <div className="content">
    <h1>Patients Details</h1>

    <table className="patients-table">

        <thead>
            <tr>
                <th>Patient ID</th>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Condition</th>
                <th>HUI Score</th>
                <th>Status</th>
                <th>Doctor</th>
            </tr>
        </thead>

        <tbody>

            <tr>
                <td>P1042</td>
                <td>Rahul SM</td>
                <td>68</td>
                <td>Male</td>
                <td>Epilepsy</td>
                <td>92%</td>
                <td className="critical">Critical</td>
                <td>Dr. Krithi Johnny</td>
            </tr>

            <tr>
                <td>P1038</td>
                <td>Priya</td>
                <td>45</td>
                <td>Female</td>
                <td>Migraine</td>
                <td>65%</td>
                <td className="moderate">Moderate</td>
                <td>Dr. Krithi Johnny</td>
            </tr>

            <tr>
                <td>P1015</td>
                <td>Vikram</td>
                <td>72</td>
                <td>Male</td>
                <td>Parkinson's Disease</td>
                <td>58%</td>
                <td className="moderate">Moderate</td>
                <td>Dr. Emily Brown</td>
            </tr>

            <tr>
                <td>P1008</td>
                <td>Anitha</td>
                <td>52</td>
                <td>Female</td>
                <td>Stroke Recovery</td>
                <td>42%</td>
                <td className="stable">Stable</td>
                <td>Dr. Michael Lee</td>
            </tr>

            <tr>
                <td>P0992</td>
                <td>Rajesh Kumar</td>
                <td>61</td>
                <td>Male</td>
                <td>Epilepsy</td>
                <td>35%</td>
                <td className="stable">Stable</td>
                <td>Dr. Krithi Johnny</td>
            </tr>

            <tr>
                <td>P1050</td>
                <td>Meera</td>
                <td>39</td>
                <td>Female</td>
                <td>Brain Tumor</td>
                <td>89%</td>
                <td className="critical">Critical</td>
                <td>Dr. David Wilson</td>
            </tr>

            <tr>
                <td>P1058</td>
                <td>Arjun</td>
                <td>56</td>
                <td>Male</td>
                <td>Alzheimer's Disease</td>
                <td>60%</td>
                <td className="moderate">Moderate</td>
                <td>Dr. Emily Brown</td>
            </tr>

            <tr>
                <td>P1064</td>
                <td>Kavya</td>
                <td>29</td>
                <td>Female</td>
                <td>Multiple Sclerosis</td>
                <td>51%</td>
                <td className="moderate">Moderate</td>
                <td>Dr. Michael Lee</td>
            </tr>

            <tr>
                <td>P1072</td>
                <td>Suresh</td>
                <td>64</td>
                <td>Male</td>
                <td>Brain Injury</td>
                <td>75%</td>
                <td className="critical">Critical</td>
                <td>Dr. David Wilson</td>
            </tr>

            <tr>
                <td>P1080</td>
                <td>Neha</td>
                <td>33</td>
                <td>Female</td>
                <td>Chronic Migraine</td>
                <td>40%</td>
                <td className="stable">Stable</td>
                <td>Dr. Krithi Johnny</td>
            </tr>

        </tbody>

    </table>
</div>

        </div>
        
        


                    
    );

}

export default Patients;