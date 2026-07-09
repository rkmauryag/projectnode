const User = require(process.env.ROOT_PATH + "/models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const loginUser = async(req, res) => {

    try{
        const data = req.body;        
        const email = data.email;
        const password = data.password;

        if(!email || !password){
           return  res.status(400).json({
                success: false,
                message: "Email and Password are required."
            });
        }

        const user = await User.findOne({ email });

            if(!user){
                 return res.status(401).json({
                    success: false,
                    message: "Invalid Email or Password."
                });
            }

            // compare password 

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid Email or Password."
            });
        }

        // jenerate jwt token

        const token = jwt.sign({
             id: user._id,
             email: user.email,
             phone:user.phone
        },
        process.env.JWT_SECRET,{
            expiresIn: process.env.JWT_EXPIRES_IN || "7d"
        });

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,        // true in production with HTTPS
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000
        });


        return res.status(200).json({
            success: true,
            message: "Login Successfully.",
            token,
            data: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone
            }
        });

    }catch(error){
        console.error(error);

    return res.status(500).json({
        success: false,
        message: error.message
    });
    }

}

module.exports = {
    loginUser
};