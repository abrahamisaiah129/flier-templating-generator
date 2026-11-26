"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { updateProfile } from "firebase/auth";
import { useAuth } from "../../context/AuthContext";
import { Button, Card, Input } from "../../components/ui";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading, signOutUser } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/auth");
    }

    if (user) {
      setDisplayName(user.displayName || "");
    }
  }, [loading, router, user]);

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!user) return;

    setSaving(true);
    setMessage("");

    try {
      await updateProfile(user, { displayName: displayName.trim() });
      setMessage("Profile updated.");
    } catch {
      setMessage("Could not update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await signOutUser();
      router.replace("/auth");
    } finally {
      setLoggingOut(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm font-bold text-slate-500">Loading profile...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section>
        <p className="text-xs font-bold uppercase tracking-wider text-orange-600">
          Account
        </p>
        <h1 className="mt-1 text-3xl font-black text-[#1B494E]">Your profile</h1>
      </section>

      <Card className="p-5 sm:p-7">
        <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={user.photoURL || "/user-icon.webp"}
            alt=""
            width={72}
            height={72}
            className="h-18 w-18 rounded-full border border-slate-200 object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-lg font-black text-[#1B494E]">
              {user.displayName || "PropKit user"}
            </p>
            <p className="truncate text-sm text-slate-500">{user.email}</p>
          </div>
        </div>

        <form onSubmit={handleSave} className="mt-6 space-y-5">
          <div>
            <label htmlFor="display-name" className="text-xs font-bold text-slate-700">
              Display name
            </label>
            <Input
              id="display-name"
              value={displayName}
              onChange={(event) => setDisplayName(event.target.value)}
              placeholder="Your name"
              className="mt-2"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700">Email</label>
            <Input value={user.email || ""} readOnly className="mt-2 bg-slate-50" />
          </div>

          {message && (
            <p
              role="status"
              className="rounded-xl bg-slate-50 px-3 py-2.5 text-sm font-semibold text-slate-700"
            >
              {message}
            </p>
          )}

          <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:justify-between">
            <Button
              type="button"
              variant="ghost"
              className="text-red-600 hover:bg-red-50 hover:text-red-700"
              disabled={loggingOut}
              onClick={handleLogout}
            >
              {loggingOut ? "Signing out..." : "Log out"}
            </Button>
            <Button type="submit" disabled={saving || !displayName.trim()}>
              {saving ? "Saving..." : "Save changes"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
