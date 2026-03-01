"use client";
import { signIn, useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [error, setError] = useState(null);
  const [seconds, setSeconds] = useState(5);

  useEffect(() => {
    if (status !== "authenticated") return;

    setSeconds(5);

    const intervalId = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          router.push("/dashboard");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalId);
  }, [status, router]);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signIn("google", {
        callbackUrl: "/dashboard",
      });
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="w-full max-w-md rounded-xl bg-slate-900 px-8 py-10 shadow-xl ring-1 ring-slate-800">
        <h1 className="mb-2 text-center text-3xl font-semibold text-slate-50">
          Login
        </h1>
        <p className="mb-8 text-center text-sm text-slate-400">
          Sign in with Google to access your dashboard.
        </p>

        {status === "authenticated" ? (
          <p className="text-center text-sm text-amber-300">
            Already logged in, Redirecting you in {seconds}
          </p>
        ) : (
          <form className="flex flex-col gap-4" onSubmit={handleLogin}>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-medium text-white shadow hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
            >
              <span>Continue with Google</span>
            </button>
            {error && <p className="text-center text-sm text-red-400">{error}</p>}
          </form>
        )}
      </div>
    </div>
  );
}
