import { getAuth } from "firebase-admin/auth";

// Custom error for invalid user assignment
class AssignmentError extends Error {
    constructor(message) {
        super(message);
        this.name = "AssignmentError";
    }
}

// Resolve a registered Firebase user
export async function resolveAssignee(uid, lookup = id => getAuth().getUser(id)) {

    // Unassign issue
    if (uid === null || uid === "") {

        return {
            assignedToUid: null,
            assignedTo: "Unassigned"
        };

    }

    // Validate Firebase UID
    if (
        typeof uid !== "string" ||
        !uid.trim() ||
        uid.length > 128
    ) {
        throw new AssignmentError("Invalid developer UID");
    }

    try {

        const user = await lookup(uid);

        if (user.disabled) {
            throw new AssignmentError(
                "Selected developer account is disabled"
            );
        }

        return {
            assignedToUid: user.uid,

            assignedTo: (
                user.displayName?.trim() ||
                `Developer (${user.uid.slice(-6)})`
            ).slice(0, 100)
        };

    } catch (error) {

        if (
            error.code === "auth/user-not-found" ||
            error.code === "auth/invalid-uid"
        ) {
            throw new AssignmentError(
                "Selected developer does not exist"
            );
        }

        throw error;
    }
}
