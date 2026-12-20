import { getAuth } from "firebase-admin/auth";

export const authenticateUser = async (req, res, next) => {

    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication token required"
        });
    }

    const token = authorization.slice(7).trim();

    try {
        const decodedToken = await getAuth().verifyIdToken(token, true);

        req.user = {
            uid: decodedToken.uid,
            email: decodedToken.email,
            name: decodedToken.name
        };

        next();

    } catch (error) {
        console.error("Authentication error:", error.code);

        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token"
        });
    }
};