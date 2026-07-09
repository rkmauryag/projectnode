import {
  FaTachometerAlt,
  FaUsers,
  FaBox,
  FaShoppingCart,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

import "../css/sidebar.css";
import { Link } from "react-router-dom";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";



const Sidebar = () => {
  const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

     return (
    <div className="sidebar">

      <div className="logo">
        Admin Panel
      </div>

      <ul>
      <li>
        <Link to="/dashboard" className="menu-item active nav-link">
            <FaTachometerAlt />
            <span>Dashboard</span>
          </Link>
      </li> 
        <li>
            <Link to='/users' className="menu-item nav-link">
                <FaUsers />
                <span>Users</span>
            </Link>
        </li>

        {/* <li>
          <FaCog />
          <span>Settings</span>
        </li> */}

        <li className="logout" onClick={handleLogout}>
          <FaSignOutAlt />
          <span>Logout</span>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar