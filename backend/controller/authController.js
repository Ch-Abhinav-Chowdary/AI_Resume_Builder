const userModel = require('../models/User.js');
const blacklistModel = require('../models/Blacklist.js')
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');


/** 
 * @name registerUserController
 * @description register a new user expects username, email and password from the request.body
 * @access Public
 * 
 */
async function registerUserController(req, res) {
    const { username, email, password } = req.body;

    if(!username || !email || !password) {
        return res.status(400).json({
            message: "Please provide username, email and password"
        })
    }

    const userAlreadyExists = await userModel.findOne({ $or: [{ username }, { email }] });

    if(userAlreadyExists) {
        return res.status(400).json({ message: "User already exist with the specified username or email" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password: hashedPassword
    });

    const token = jwt.sign({
        id: user._id, username: user.username},
        process.env.JWT_SECRET,
        { expiresIn: '30d' }
    )

    res.cookie('token', token);
    delete user.password;
    return res.status(201).json({ message: "User registered successfully", user: user });
}

/** 
 * @name loginUserContoller
 * @description login the existing user expects username or email and password from the request.body
 * @access Public
 * 
 */

async function loginUserController(req, res) {

    const { email, password } = req.body;
    const user = await userModel.findOne({ email }).lean();

    if(!user) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const passwordMatched = await bcrypt.compare(password, user.password);

    if(!passwordMatched) {
        return res.status(400).json({
            message: "Invalid email or password"
        })
    }

    const token = jwt.sign({id: user._id, username: user.username},
        process.env.JWT_SECRET,
        { expiresIn: '30d' }
    );

    res.cookie('token', token);

    delete user.password;

    res.status(200).json({
        message: "User logged in successfully",
        user: user,
    })
}


/**
 * @name logoutUserController
 * @description clear the token from the user cookie and add the token into the blacklist
 * @access Public
 * 
 */

async function logoutUserController(req, res) {
    const token = req.cookies.token;


    if(token) {
        await blacklistModel.create({token});
    }

    res.clearCookie("token")

    res.status(200).json({
        message: "logged out successfully"
    })

}

/** 
 * @name getMeController
 * @description get the current logged-in user's information
 * @access Private
 * 
 */

async function getMeController(req, res) {
    const user = await userModel.findById(req.user.id);

    res.status(200).json({
        message: "user details fetched successfully",
        user: {
            id: user._id,
            username: user.username,
            email: user.email
        }
    })
}


module.exports = {
    registerUserController, loginUserController, logoutUserController, getMeController
};