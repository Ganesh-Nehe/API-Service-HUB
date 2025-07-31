import jwt from 'jsonwebtoken';
import dotenv from "dotenv";
import { forBidden, unauthorized } from '../data/constants.js';
import { handleResponseWithoutData } from '../utils/'
import { forbiddenResponse, unauthorizedResponse } from '../data/resStatus.js';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET?.trim() || 'xyz@123';
const EXPIRES_IN = '1h';

export const generateJWTToken = (payload) => {
    return jwt.sign(payload, JWT_SECRET, { expiresIn: EXPIRES_IN });
};

export const validateToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return handleResponseWithoutData(res, unauthorizedResponse, unauthorized);
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next(); // Token is valid
    } catch (err) {
        handleResponseWithoutData(res, forbiddenResponse, forBidden);
    }
};
