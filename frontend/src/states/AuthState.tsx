"use client";
import { useReducer, useCallback } from "react";
import AuthContext from "@/contexts/AuthContext";
import AuthReducer from "@/reducers/AuthReducer";
import axiosGuest from "@/axios/axiosGuest";

export default function AuthState({ children }: { children: React.ReactNode }) {
  const initialState = { user: null };
  const [state, dispatch] = useReducer(AuthReducer, initialState);

  const getUser = useCallback(async () => {
    console.log("getUser called");
    let token = localStorage.getItem("auth_token");
    if (!token) return;
    try {
      console.log('log 1', token);
      const res = await axiosGuest.get("/user", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log('log 2', res)
      dispatch({ type: "LOGIN", payload: res.data });
    } catch (err) {
      console.error("Error fetching user:", err);
      dispatch({ type: "LOGOUT" });
    }
  }, []);

  const logout = async () => {
    localStorage.removeItem("auth_token");
    dispatch({ type: "LOGOUT" });
  }

  return (
    <AuthContext.Provider value={{ user: state.user, getUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
