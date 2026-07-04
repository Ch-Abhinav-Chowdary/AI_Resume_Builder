const express = require('express');
const authControllers = require('../controller/authController.js');
const authMiddleware = require("../middlewares/auth.middleware.js");

const authRouter = express.Router();


/** 
* @route POST /api/auth/register
* @description Register a new user 
* @access Public
*/

authRouter.post('/register', authControllers.registerUserController, (req, res)=>{
    res.json({ message: "message received" });
});


/**
 * @name POST /api/auth/login
 * @description Login an existing user with email and password
 * @access Public
 * 
 */

authRouter.post('/login', authControllers.loginUserController);


/** 
 * @name GET api/auth/logout
 * @description clear token from user cookie and add the token into the blacklist
 * @access Public 
 * 
 */

authRouter.get('/logout', authControllers.logoutUserController, (req, res)=>{
    console.log("requst hit")
});


/** 
 * @name GET api/auth/get-me
 * @description get's the currently logged in user details
 * @access Private
 * 
 */

authRouter.get('/get-me', authMiddleware.authUser, authControllers.getMeController);

module.exports = authRouter;