import React, { useState } from "react";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import "../css/login.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import Cookies from "js-cookie";
import { toast } from "react-toastify";

const Login = () => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const { login } = useAuth();


    const handleSubmit = async(e) => {
        e.preventDefault();

        const data = {
            email:email,
            password:password
        };
        try{
            const response = await axios.post(
            `${import.meta.env.VITE_APP_SERVER_URL}/api/auth/login`,
            data,
            {
                withCredentials: true
            });

        if(response.data.success){

            Cookies.set("token", response.data.token, {
                expires: 7
            });
            
            login(
                response.data.data,
                response.data.token
            );
        }
        toast.success("Login Successfully");
        navigate('/dashboard')

        }catch(error){
            toast.error(error.message);
        }
    }

     return (
        <div className="login-container">

            <div className="login-card">

                <h2>Admin Login</h2>

                <p>Please login to continue</p>

                <form onSubmit={handleSubmit}>

                    <div className="input-box">

                        <FaEnvelope className="icon" />

                        <input
                            type="email"
                            placeholder="Email Address"
                            value={email}
                            required
                            onChange={(e) => setEmail(e.target.value)}
                        />

                    </div>

                    <div className="input-box">

                        <FaLock className="icon" />

                        <input
                            
                            placeholder="Password"
                            required
                            value={password}
                            type="password"
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        {/* <span
                            className="eye"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? <FaEyeSlash /> : <FaEye />}
                        </span> */}

                    </div>

                    <button type="submit">
                        Login
                    </button>

                </form>

            </div>

        </div>

    );
}

export default Login;