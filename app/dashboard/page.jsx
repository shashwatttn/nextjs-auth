"use client";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [users, setUsers] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState(null);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;

    const fetchUsers = async () => {
      try {
        setUsersLoading(true);
        setUsersError(null);
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) {
          throw new Error("Failed to fetch users");
        }
        const data = await res.json();
        setUsers(data);
      } catch (error) {
        setUsersError(error.message);
      } finally {
        setUsersLoading(false);
      }
    };

    fetchUsers();
  }, [status]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <p className="text-sm text-slate-200">Checking your session...</p>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-slate-800 bg-slate-900/70 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div>
            <h1 className="text-lg font-semibold">Dashboard</h1>
            <p className="text-xs text-slate-400">
              Welcome back, {session.user?.name || "User"}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {session.user?.email && (
              <span className="hidden text-xs text-slate-400 sm:inline">
                {session.user.email}
              </span>
            )}
            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-100 shadow hover:bg-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <section className="mb-8 rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow">
          <h2 className="mb-2 text-base font-semibold text-slate-100">
            Account overview
          </h2>
          <p className="text-sm text-slate-400">
            You are logged in with Google as{" "}
            <span className="font-medium text-slate-100">
              {session.user?.email}
            </span>
            .
          </p>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 shadow">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-slate-100">
              Users from JSONPlaceholder
            </h2>
            {usersLoading && (
              <span className="text-xs text-slate-400">Loading users…</span>
            )}
          </div>

          {usersError && (
            <p className="text-sm text-red-400">
              Failed to load users: {usersError}
            </p>
          )}

          {!usersLoading && !usersError && users.length === 0 && (
            <p className="text-sm text-slate-400">No users found.</p>
          )}

          {!usersLoading && !usersError && users.length > 0 && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {users.map((user) => (
                <article
                  key={user.id}
                  className="flex flex-col rounded-lg border border-slate-800 bg-slate-950/60 p-4 shadow-sm"
                >
                  <h3 className="mb-1 text-sm font-semibold text-slate-50">
                    {user.name}
                  </h3>
                  <p className="mb-2 text-xs text-slate-400">
                    @{user.username.toLowerCase()}
                  </p>
                  <p className="mb-1 text-xs text-slate-300">{user.email}</p>
                  <p className="mb-3 text-xs text-slate-400">
                    {user.address.city}, {user.address.street}
                  </p>
                  <div className="mt-auto flex items-center justify-between text-[11px] text-slate-500">
                    <span>{user.phone}</span>
                    <span className="truncate">{user.website}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
