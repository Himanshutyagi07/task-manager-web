"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    
    if (token) {
      setIsAuthenticated(true);
      if (pathname === "/login" || pathname === "/register") {
        router.push("/");
      }
    } else {
      setIsAuthenticated(false);
      if (pathname !== "/login" && pathname !== "/register") {
        router.push("/login");
      }
    }
  }, [pathname, router]);

  if (isAuthenticated === null) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Prevent rendering protected content while redirecting to login
  if (!isAuthenticated && pathname !== "/login" && pathname !== "/register") {
    return null;
  }

  // Prevent rendering auth content while redirecting to dashboard
  if (isAuthenticated && (pathname === "/login" || pathname === "/register")) {
    return null;
  }

  return <>{children}</>;
}
