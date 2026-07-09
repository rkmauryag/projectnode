import { useEffect } from "react";
import "../css/adduser.css";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "../validation/validation";

const EditUser = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { token } = useAuth();

    const config = {
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        withCredentials: true,
    };

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    });

    // Get User Details
    const editUser = async () => {
        try {
            const response = await axios.post(
                `${import.meta.env.VITE_APP_SERVER_URL}/api/users/edit`,
                { id },
                config
            );

            if (response.data.success) {
                const user = response.data.data;

                reset({
                    name: user.name || "",
                    email: user.email || "",
                    phone: user.phone || "",
                    address: user.address || "",
                });
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    useEffect(() => {
        if (id) {
            editUser();
        }
    }, [id]);

    // Update User
    const onSubmit = async (data) => {
        try {
            const response = await axios.put(
                `${import.meta.env.VITE_APP_SERVER_URL}/api/users/update`,
                {
                    id,
                    ...data,
                },
                config
            );

            if (response.data.success) {
                toast.success(response.data.message);
                navigate("/users");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    return (
        <div className="user-form-container">
            <h2>Update User</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                <div className="form-group">
                    <label>Name <sup className="text-danger">*</sup></label>

                    <input
                        type="text"
                        placeholder="Enter Name"
                        {...register("name")}
                    />

                    <p className="error">
                        {errors.name?.message}
                    </p>
                </div>

                <div className="form-group">
                    <label>Email <sup className="text-danger">*</sup></label>

                    <input
                        type="email"
                        readOnly
                        {...register("email")}
                    />

                    <p className="error">
                        {errors.email?.message}
                    </p>
                </div>

                <div className="form-group">
                    <label>Phone <sup className="text-danger">*</sup></label>

                    <input
                        type="text"
                        placeholder="Enter Phone"
                        {...register("phone")}
                    />

                    <p className="error">
                        {errors.phone?.message}
                    </p>
                </div>

                <div className="form-group">
                    <label>Address <sup className="text-danger">*</sup></label>

                    <textarea
                        rows="3"
                        placeholder="Enter Address"
                        {...register("address")}
                    />

                    <p className="error">
                        {errors.address?.message}
                    </p>
                </div>

                <button
                    type="submit"
                    className="btn-submit"
                >
                    Update User
                </button>

            </form>
        </div>
    );
};

export default EditUser;