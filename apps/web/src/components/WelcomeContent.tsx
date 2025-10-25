"use client";

// import { useSession } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function WelcomeContent() {
  const [session, setSession] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  useEffect(() => {
    let isMounted = true;

    async function fetchSession() {
      try {
        const response = await fetch(
          "http://localhost:3000/api/auth/get-session",
          {
            method: "GET",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
          }
        );

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message ?? "Failed to fetch session");
        }

        const data = await response.json();
        console.log("Fetched session:", data);
        if (isMounted) setSession(data);
      } catch (error) {
        console.error("Error fetching session:", error);
        if (isMounted) setSession(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchSession();
    return () => {
      isMounted = false;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="text-center space-y-6">
        <h1 className="text-3xl font-bold">Loading...</h1>
      </div>
    );
  }

  async function handleSignOut() {
    try {
      const response = await fetch("http://localhost:3000/api/auth/sign-out", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
        credentials: "include",
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Sign-out failed:", errorData);
        setErrorMessage(errorData.message || "Sign-up failed");
        return;
      }
      const responseData = await response.json();
      console.log("Sign-out successful:", responseData);
      setSession(null);
    } catch (error) {
      console.error("Error during sign-up:", error);
    }
  }

  return (
    <div className="text-center space-y-6">
      {!session ? (
        <>
          <h1 className="text-3xl font-bold">Welcome to Our App</h1>
          <Button asChild size="lg">
            <Link href="/auth/login">Sign In / Sign Up</Link>
          </Button>
        </>
      ) : (
        <>
          <h1 className="text-3xl font-bold">
            Welcome {session.user?.name || "back"}!
          </h1>
          <h2>{session.session?.id}</h2>
          <Button size="lg" variant="destructive" onClick={handleSignOut}>
            Sign Out
          </Button>
        </>
      )}
    </div>
  );
}
