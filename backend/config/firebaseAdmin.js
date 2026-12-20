import {
    initializeApp,
    applicationDefault,
    getApps
} from "firebase-admin/app";

import { getAuth } from "firebase-admin/auth";

const initializeFirebaseAdmin = () => {
    if (getApps().length === 0) {
        initializeApp({
            credential: applicationDefault()
        });

        console.log("Firebase Admin initialized");
    }

    return getAuth();
};

export default initializeFirebaseAdmin;