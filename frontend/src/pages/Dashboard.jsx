import {
  FaUsers,
  FaBoxOpen,
  FaShoppingCart,
  FaRupeeSign,
} from "react-icons/fa";

import "../css/dashboard.css";
import { useAuth } from "../context/AuthContext";
 

const Dashboard = () => {
   const { user } = useAuth();

   console.log(user);

     return (

    <div className="dashboard">

      <h2>Dashboard fsdfsfdsfjl</h2>
      <h2>Welcome {user?.name}</h2>

      <div className="card-container">

        <div className="card users">
          <div>
            <h4>Total Users</h4>
            <h2>1250</h2>
          </div>
          <FaUsers className="card-icon" />
        </div>

        <div className="card products">
          <div>
            <h4>Total Products</h4>
            <h2>320</h2>
          </div>
          <FaBoxOpen className="card-icon" />
        </div>

        <div className="card orders">
          <div>
            <h4>Total Orders</h4>
            <h2>860</h2>
          </div>
          <FaShoppingCart className="card-icon" />
        </div>
      </div>
    </div>
  );
}

export default Dashboard