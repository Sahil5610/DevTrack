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

function AuthProvider({ children }) {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Monitor authentication state
    useEffect(() => {

        const unsubscribe = onAuthStateChanged(
            auth,
            (currentUser) => {

                setUser(currentUser);
                setLoading(false);

            }
        );

        return unsubscribe;

    }, []);

    // Register with email and password
    const register = async (name, email, password) => {

        const credential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        // Save developer name
        await updateProfile(credential.user, {
            displayName: name.trim()
        });

        // Refresh token with updated profile
        await credential.user.getIdToken(true);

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