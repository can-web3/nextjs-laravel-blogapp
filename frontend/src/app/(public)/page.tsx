"use client";
import AuthContext from "@/contexts/AuthContext";
import { useContext } from "react";

export default function Page() {
  const { user } = useContext(AuthContext);

  return (
    <div>
      page
      {user ? (
        <div>
          <h2>Welcome, {user.name}!</h2>
          <p>Your email: {user.email}</p>
        </div>
      ) : (
        <p>user yok</p>
      )}
    </div>
  );
}
