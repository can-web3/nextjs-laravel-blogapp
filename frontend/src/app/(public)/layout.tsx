"use client";

import Header from "@/components/Header";
import AuthContext from "@/contexts/AuthContext";
import { useContext, useEffect } from "react";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { getUser } = useContext(AuthContext);

  useEffect(() => {
    getUser();
  }, [getUser]);

  return (
    <div>
      <Header />
      <main>{children}</main>
    </div>
  );
}
