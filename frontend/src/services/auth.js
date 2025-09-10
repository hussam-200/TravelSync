import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export const login = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    // You might want to store some user info in localStorage, but Firebase handles session management
    localStorage.setItem("userInfo", JSON.stringify({ uid: user.uid, email: user.email, accessToken: user.accessToken }));
    return user;
  } catch (error) {
    console.error("Error logging in:", error.message);
    throw error;
  }
};

export const register = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    localStorage.setItem("userInfo", JSON.stringify({ uid: user.uid, email: user.email, accessToken: user.accessToken }));
    return user;
  } catch (error) {
    console.error("Error registering:", error.message);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem("userInfo");
  } catch (error) {
    console.error("Error logging out:", error.message);
    throw error;
  }
};
