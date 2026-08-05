import "./Sidebar.css";
import { Link } from "react-router-dom";

function Sidebar() {

  return (
    <aside className="sidebar">

      <h2>NEURA</h2>

      <div className="sidebar-menu">

        <Link to="/medical-records">
          📄 Medical Records
        </Link>

        <Link to="/health-check">
          🩺 Health Check
        </Link>

        <Link to="/ai-assistant">
          🤖 AI Assistant
        </Link>

      </div>

    </aside>
  );
}

export default Sidebar;