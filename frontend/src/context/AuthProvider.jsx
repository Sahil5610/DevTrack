import { useEffect, useState } from "react";

import {
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "firebase/auth";

import { auth } from "../config/firebase";
import AuthContext from "./authContext";

function getDeveloperType(uid) {

    try {

        return (
            localStorage.getItem(`developerType_${uid}`) ||
            "Developer"
        );

    } catch {

        return "Developer";

    }
}

function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [developerType, setDeveloperType] = useState("");

    // Monitor authentication state
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(
            auth,
            (currentUser) => {

                setUser(currentUser);

                if (currentUser) {

                    // Retrieve developer type for this account
                    setDeveloperType(
                        getDeveloperType(currentUser.uid)
                    );

                } else {

                    setDeveloperType("");

                }

                setLoading(false);

            }
        );

        return unsubscribe;

    }, []);

    // Register with email and password
    const register = async (
        name,
        email,
        password,
        selectedDeveloperType
    ) => {

        const credential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        // Save developer name in Firebase
        await updateProfile(credential.user, {
            displayName: name.trim()
        });

        // Save developer type locally
        try {

            localStorage.setItem(
                `developerType_${credential.user.uid}`,
                selectedDeveloperType
            );

        } catch {

            console.warn("Unable to save developer type locally.");

        }

        // Refresh token with updated profile
        await credential.user.getIdToken(true);

        // Update authentication context
        setUser(credential.user);
        setDeveloperType(selectedDeveloperType);

        return credential;
    };

    // Login with email and password
    const login = (email, password) => {

        return signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    };

    // Logout
    const logout = () => {

        return signOut(auth);

    };

    // Authentication context value
    const value = {
        user,
        loading,
        developerType,
        register,
        login,
        logout
    };

    return (

        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>

    );
}

export default AuthProvider;