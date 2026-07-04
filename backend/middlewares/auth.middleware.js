const jwt = require('jsonwebtoken');
const blacklistModel = require('../models/Blacklist.js');

async function authUser(req, res, next) {
    const token = req.cookies.token;

    if(!token) {
        return res.status(401).json({ message: "Token not provided" });
    }

    const isBlacklisted = await blacklistModel.findOne({ token });

    if(isBlacklisted) {
        return res.status(401).json({ message: "Invalid token provided" });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        
        next();
    } catch(err) {
        return res.status(401).json({ message: "Invalid token" });
    }
}

module.exports = { authUser };