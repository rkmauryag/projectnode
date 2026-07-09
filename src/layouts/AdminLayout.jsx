import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const AdminLayout = () => {
    return (
        <>
            <Sidebar />
            <Navbar />
             <div className="main-content">
                <Outlet />
            </div>
        </>

    );
}


export default AdminLayout