import { createContext } from "react";

export type AuthContextType = {
  user: any | null;
  getUser: () => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  getUser: async () => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("getUser called outside of <AuthState> provider.");
    }
  },
  logout: async () => {
    if (process.env.NODE_ENV !== "production") {
      console.warn("logout called outside of <AuthState> provider.");
    }
  },
});

export default AuthContext;
