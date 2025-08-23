"use client";

import Header from "@/components/Header";
import AuthContext from "@/contexts/AuthContext";
import { useContext, useEffect, useState } from "react";

export default function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { user, getUser } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      await getUser();
      setLoading(false);
    })()
  }, []);

  return (
    <div>
      <Header />
      <p>username: {JSON.stringify(user?.username, null, 2)}</p>
      <main>{children}</main>
    </div>
  );
}
