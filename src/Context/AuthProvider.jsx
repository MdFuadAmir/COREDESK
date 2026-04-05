import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onIdTokenChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import auth from "../Firebase/firebase.config";

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const googleProvider = new GoogleAuthProvider();
  //   creat user
  const signup = async (email, password) => {
    setAuthLoading(true);
    try {
      return await createUserWithEmailAndPassword(auth, email, password);
    } finally {
      setAuthLoading(false);
    }
  };
  // login user
  const login = async (email, password) => {
    setAuthLoading(true);
    try {
      return await signInWithEmailAndPassword(auth, email, password);
    } finally {
      setAuthLoading(false);
    }
  };
  //   logout
  const logout = async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
      localStorage.removeItem("access-token");
    } finally {
      setAuthLoading(false);
    }
  };
  //   update profile
  const updateUserProfile = async (profileInfo) => {
    setAuthLoading(true);
    try {
      return await updateProfile(auth?.currentUser, profileInfo);
    } finally {
      setAuthLoading(false);
    }
  };

  //   google login
  const loginWithGoogle = async () => {
    setAuthLoading(true);
    try {
      return await signInWithPopup(auth, googleProvider);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onIdTokenChanged(auth, async (currentUser) => {
      if (currentUser) {
        const token = await currentUser.getIdToken();
        localStorage.setItem("access-token", token);
        setUser(currentUser);
      } else {
        localStorage.removeItem("access-token");
        setUser(null);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const authInfo = {
    user,
    authLoading,
    signup,
    login,
    logout,
    updateUserProfile,
    loginWithGoogle,
  };
  return (
    <AuthContext.Provider value={authInfo}>{children}</AuthContext.Provider>
  );
};

export default AuthProvider;
