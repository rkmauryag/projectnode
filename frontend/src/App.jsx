import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Navbar from "./components/Navbar";
import UserList from "./pages/UserList";
import Login from "./pages/Login";
import AdminLayout from "./layouts/AdminLayout";
import AddUser from "./pages/AddUser";
import EditUser from "./pages/EditUser";
import ProtectedRoute from "./routes/ProtectedRoute";
function App(){
    return (   
      <>
      <BrowserRouter>
        <Routes>
           {/* Login Page */}
          <Route path="/" element={<Login />} />
       
          <Route element={<AdminLayout/>}>
            <Route element={<ProtectedRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/users" element={<UserList />} />
              <Route path="/users/add-user" element={<AddUser />} />
              <Route path="/users/edit-user/:id" element={<EditUser />} />
            </Route>
          </Route>
        </Routes>
      </BrowserRouter>
       {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        theme="colored"
      />
  </>
  );
}
export default App