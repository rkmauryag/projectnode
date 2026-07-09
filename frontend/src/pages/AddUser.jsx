import "../css/adduser.css";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { schema } from "../validation/validation";

const AddUser = () => {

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

    const onSubmit = async (data) => {

        try {

            const response = await axios.post(
                `${import.meta.env.VITE_APP_SERVER_URL}/api/create`,
                data,
                config
            );

            if (response.data.success) {

                toast.success(response.data.message);

                reset();

                navigate("/users");
            }

        } catch (error) {

            toast.error(
                error.response?.data?.message || error.message
            );

        }

    };

    return (
        <div className="user-form-container">

            <h2>Add User</h2>

            <form onSubmit={handleSubmit(onSubmit)}>

                {/* Name */}

                <div className="form-group">

                    <label>Name <sup className="text-danger">*</sup></label>

                    <input
                        type="text"
                        placeholder="Enter Name"
                        {...register("name")}
                    />

                    <p className="error text-left">
                        {errors.name?.message}
                    </p>

                </div>

                {/* Email */}

                <div className="form-group">

                    <label>Email <sup className="text-danger">*</sup></label>

                    <input
                        type="email"
                        placeholder="Enter Email"
                        {...register("email")}
                    />

                    <p className="error">
                        {errors.email?.message}
                    </p>

                </div>

                {/* Password */}

                <div className="form-group">

                    <label>Password <sup className="text-danger">*</sup></label>

                    <input
                        type="password"
                        placeholder="Enter Password"
                        {...register("password")}
                    />

                    <p className="error">
                        {errors.password?.message}
                    </p>

                </div>

                {/* Phone */}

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

                {/* Address */}

                <div className="form-group">

                    <label>Address <sup className="text-danger">*</sup></label>

                    <textarea
                        rows="4"
                        placeholder="Enter Address"
                        {...register("address")}
                    ></textarea>

                    <p className="error">
                        {errors.address?.message}
                    </p>

                </div>

                <button
                    type="submit"
                    className="btn-submit"
                >
                    Save User
                </button>

            </form>

        </div>
    );
};

export default AddUser;