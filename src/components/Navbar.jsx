import {
  FaBars,
  FaBell,
  FaSearch,
  FaUserCircle
} from "react-icons/fa";

import "../css/navbar.css";


const  Navbar = () => {

  return (

    <div className="navbar">

      <div className="navbar-left">

        <FaBars className="menu-icon" />

        <h3>Dashboard</h3>

      </div>

      <div className="navbar-right">

        <div className="search-box">

          <FaSearch />

          <input
            type="text"
            placeholder="Search..."
          />

        </div>

        <FaBell className="nav-icon" />

        <div className="profile">

          <FaUserCircle className="profile-icon" />

          <span>Admin</span>

        </div>

      </div>

    </div>

  );

}

export default Navbar;