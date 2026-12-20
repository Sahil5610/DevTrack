import { getAuth } from "firebase-admin/auth";

function assignmentError(message) {
    const error = new Error(message);
    error.statusCode = 400;

    return error;
}

export const resolveAssignee = async (uid) => {

    // No developer