const User = require(process.env.ROOT_PATH + "/models/User");
const bcrypt = require("bcryptjs");

const createUser = async (req,res) => {

        try{
            const data = req.body;
            const email = data.email;
            const phone = data.phone;
            const emailExists = await User.findOne({ email });
             
             if (emailExists) {
                return res.status(400).json({
                    success: false,
                    message: "Email already exists.",
                });
            }
            // Check phone
            const phoneExists = await User.findOne({ phone });

            if (phoneExists) {
            return res.status(400).json({
                success: false,
                message: "Phone number already exists.",
            });
            }
            // Hash password
            const hashedPassword = await bcrypt.hash(data.password, 10);

            const user = await User.create({
                name:data.name,
                email:data.email,
                password:hashedPassword,
                phone:data.phone,
                address:data.address ?? null,
                profile_picture:data.profile_picture ?? null,
            });

            res.send({
                success: true,
                message: "User registered successfully.",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    phone: user.phone,
                },
            });
        }catch(error){
             console.error(error);

            res.status(500).json({
            success: false,
            message: "Internal Server Error",
            });

        }
} 

const userList = async(req,res) => {

     try{
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const totalRecords = await User.countDocuments();

        const users = await User.find()
                    .select("-password")
                    .sort({ createdAt: -1 })
                    .skip(skip)
                    .limit(limit);

        const totalPages = Math.ceil(totalRecords / limit);
        
        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: users,
            pagination: {
                currentPage: page,
                perPage: limit,
                totalRecords,
                totalPages,
                hasNextPage: page < totalPages,
                hasPreviousPage: page > 1
            }
        });

     }catch(error){
             console.error(error);
            res.status(500).json({
            success: false,
            message: "Internal Server Error",
            });

        }

}

const EditUser = async (req,res) => {
    try {
        const data = req.body;
        const id = data.id;
        const user = await User.findOne({ _id: id }).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "User fetched successfully",
            data: user
        });

        } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

const updateUser = async (req, res) => {
    try {

        const { id, phone, name, email, address } = req.body;
        const user = await User.findOne({ _id: id }).select("-password");

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }

            if (email) {
                const emailExists = await User.findOne({
                    email,
                    _id: { $ne: user._id } // Ignore the current user
                });

                if (emailExists) {
                    return res.status(400).json({
                        success: false,
                        message: "Email already exists."
                    });
                }
            }

             if (phone) {
                const phoneExists = await User.findOne({
                    phone,
                    _id: { $ne: user._id } // Ignore the current user
                });

                if (phoneExists) {
                    return res.status(400).json({
                        success: false,
                        message: "Phone already exists."
                    });
                }
            }


            user.name = name ?? user.name;
            user.email = email ?? user.email ?? email;
            user.phone = phone ?? user.phone ?? phone;
            user.address = address ?? user.address;
            await user.save();

        return res.status(200).json({
            success: true,
            message: "User updated successfully.",
            data: user
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });

    }
};

const deleteUser = async(req,res) => {
     try {

        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "User deleted successfully."
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

module.exports = {
    createUser,
    userList,
    EditUser,
    updateUser,
    deleteUser
};