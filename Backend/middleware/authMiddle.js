const jwt = require('jsonwebtoken');
const SECRET = "mern_auth_secret_2026";

const verifyToken = (req, res, next) => {
    // 1. Frontend dono format (Authorization ya authorization) bhej sakta hai, isliye dono check kiye hain
    const authHeader = req.headers.authorization || req.headers.Authorization;

    // 2. Agar header nahi mila ya usme "Bearer " nahi laga, toh request yahi rok do
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Unauthorized. Token missing." });
    }

    // 3. Header se actual token string ko alag (split) karo
    const token = authHeader.split(" ")[1];

    try {
        // 4. Token ko secret key ke saath verify karo
        const payload = jwt.verify(token, SECRET);
        
        // 5. User ka data request object mein save karo taaki agle routes isse use kar sakein
        req.user = payload;
        
        // 6. Agle function/route par jaane ki permission do
        next();
    } catch (error) {
        // 7. Agar token galat hai ya expire ho chuka hai (Spelling fix: Invalid Token)
        return res.status(403).json({ message: "Invalid or Expired Token" });
    }
};

module.exports = { verifyToken };