const jwt = require('jsonwebtoken');

function generateToken(user) {
    return jwt.sign(
        { id: user._id, isAdmin: user.isAdmin },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );
}

function verifyToken(req, res, next) {
    const token = req.headers.token;
    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
            next();
        } catch (err) {
            res.status(401).json({ message: 'Invalid token, access denied' });
        }
    } else {
        res.status(401).json({ message: 'No token provided' });
    }
}

function verifyTokenAndAuth(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.id === req.params.id || req.user.isAdmin) {
            next();
        } else {
            return res.status(403).json({ message: 'Not authorized to update/view this profile' });
        }
    });
}


function verifyAdmin(req, res, next) {
    verifyToken(req, res, () => {
        if (req.user.isAdmin) {
            next();
        } else {
            return res.status(403).json({ message: 'Access denied, admin only' });
        }
    });
}

module.exports = { verifyToken, verifyTokenAndAuth, verifyAdmin, generateToken };