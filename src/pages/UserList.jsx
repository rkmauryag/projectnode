import { FaEdit, FaTrash, FaPlus, FaAngleLeft,FaAngleRight } from "react-icons/fa";
import "../css/user.css";
import Cookies from "js-cookie";
import { useAuth } from "../context/AuthContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";


const  UserList = () => {
    const [users, setUsers] = useState([]);
    // pagination
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const limit = 10;

    const { token, user } = useAuth();
    
    const config = {
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
        },
        withCredentials: true
    };

    const userLists = async() => {
        try{
            const response = await axios.get(
             `${import.meta.env.VITE_APP_SERVER_URL}/api/users?page=${page}&limit=${limit}`,
            config
            );

            if(response.data.success){
                setUsers(response.data.data)
                setTotalPages(response.data.pagination.totalPages);
            }
            //  toast.success(response.data.message);

        }catch(error){
                toast.error(error.message);
        }
        
    }; 
// delete user


const DeleteUser = async (id) => {
    try {
        const response = await axios.delete(
            `${import.meta.env.VITE_APP_SERVER_URL}/api/users/delete/${id}`,
            config
        );

        if (response.data.success) {
            toast.success(response.data.message);

            // Refresh user list
            userLists();
        }
    } catch (error) {
        toast.error(error.response?.data?.message || error.message);
    }
};


useEffect(() => {
    userLists();
    console.log("Page Changed:", page);
}, [page]);
    
    return (

        <div className="users-page">

            <div className="page-header">
                <h2>User List</h2>
                <Link to='/users/add-user' className="add-btn nav-link">
                        <FaPlus />
                        Add User
                </Link>
            </div>

            <div className="table-card">
                <table>
                    <thead>
                        <tr>

                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Mobile</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user,index) => (
                            <tr key={index}>
                                <td>{(page - 1) * limit + index + 1}</td>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td>{user.phone}</td>
                                <td>
                                   <Link to={`/users/edit-user/${user._id}`}>
                                            <FaEdit />
                                    </Link>
                                    &nbsp;&nbsp;&nbsp;

                                    <FaTrash  onClick={() => DeleteUser(user._id)} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="pagination">
                    <button
                        className="page-btn"
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                    >
                        <FaAngleLeft />
                    </button>
                    <span className="page-info">
                        {page} / {totalPages}
                    </span>
                    <button
                        className="page-btn"
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                    >
                        <FaAngleRight />
                    </button>
                    </div>
            </div>
        </div>
    );
}

export default UserList;