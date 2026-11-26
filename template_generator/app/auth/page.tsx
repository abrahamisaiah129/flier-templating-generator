"use client";

import Image from "next/image";
import { useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
} from "firebase/auth";
import { auth, googleProvider } from "../../lib/firebase";
import { Button } from "../../components/ui";
import { Input } from "../../components/ui";

type AuthMode = "signin" | "signup";

function getAuthErrorMessage(code: string) {
  const messages: Record<string, string> = {
    "auth/email-already-in-use": "An account already exists with this email.",
    "auth/invalid-credential": "Email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/too-many-requests": "Too many attempts. Please try again later.",
    "auth/weak-password": "Password must contain at least 6 characters.",
  };

  return messages[code] || "Authentication failed. Please try again.";
}

export default function AuthPage() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError("");
    setNotice("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");

    try {
      if (mode === "signin") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        if (!name.trim()) {
          throw { code: "auth/name-required" };
        }

        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name.trim() });
      }

      router.replace("/dashboard");
    } catch (caughtError) {
      const code =
        typeof caughtError === "object" &&
        caughtError !== null &&
        "code" in caughtError
          ? String(caughtError.code)
          : "";

      setError(
        code === "auth/name-required"
          ? "Enter your full name."
          : getAuthErrorMessage(code)
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    setError("");
    setNotice("");

    try {
   const result=   await signInWithPopup(auth, googleProvider);
      router.push("/dashboard");
      console.log(result.user.email


        
      );
    } catch (caughtError) {
      const code =
        typeof caughtError === "object" &&
        caughtError !== null &&
        "code" in caughtError
          ? String(caughtError.code)
          : "";

      setError(getAuthErrorMessage(code));
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      setError("Enter your email address first.");
      return;
    }

    setLoading(true);
    setError("");
    setNotice("");

    try {
      await sendPasswordResetEmail(auth, email);
      setNotice("Password reset instructions have been sent to your email.");
    } catch (caughtError) {
      const code =
        typeof caughtError === "object" &&
        caughtError !== null &&
        "code" in caughtError
          ? String(caughtError.code)
          : "";

      setError(getAuthErrorMessage(code));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F4F9F9] px-4 py-8 sm:flex sm:items-center sm:justify-center sm:p-8">
      <section className="mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-teal-950/10">
        <div className="bg-[#1B494E] px-6 py-8 text-center text-white">
          <Image
            src="/propkit-logo.png"
            alt="PropKit"
            width={138}
            height={105}
            priority
            className="mx-auto h-20 w-auto object-contain"
          />
          <h1 className="mt-4 text-2xl font-black">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-2 text-sm text-white/70">
            {mode === "signin"
              ? "Sign in to manage your property marketing."
              : "Start creating branded property marketing kits."}
          </p>
        </div>

        <div className="p-5 sm:p-7">
          <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => switchMode("signin")}
              className={`h-10 rounded-lg text-sm font-bold transition-colors ${
                mode === "signin"
                  ? "bg-white text-[#1B494E] shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => switchMode("signup")}
              className={`h-10 rounded-lg text-sm font-bold transition-colors ${
                mode === "signup"
                  ? "bg-white text-[#1B494E] shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Create account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "signup" && (
              <div>
                <label htmlFor="name" className="text-xs font-bold text-slate-700">
                  Full name
                </label>
                <Input
                  id="name"
                  name="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="John Doe"
                  autoComplete="name"
                  className="mt-2"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="text-xs font-bold text-slate-700">
                Email address
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                autoComplete="email"
                required
                className="mt-2"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="text-xs font-bold text-slate-700">
                  Password
                </label>
                {mode === "signin" && (
                  <button
                    type="button"
                    onClick={handlePasswordReset}
                    className="text-xs font-bold text-orange-600 hover:text-orange-700"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="relative mt-2">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Minimum 6 characters"
                  autoComplete={mode === "signin" ? "current-password" : "new-password"}
                  required
                  className="pr-16"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-50 px-3 py-2.5 text-sm font-semibold text-red-700">
                {error}
              </p>
            )}
            {notice && (
              <p role="status" className="rounded-xl bg-emerald-50 px-3 py-2.5 text-sm font-semibold text-emerald-700">
                {notice}
              </p>
            )}

            <Button type="submit" fullWidth size="lg" disabled={loading}>
              {loading
                ? "Please wait..."
                : mode === "signin"
                  ? "Sign in"
                  : "Create account"}
            </Button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="text-xs font-semibold text-slate-400">or</span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            size="lg"
            disabled={loading}
            onClick={handleGoogleSignIn}
          >
            Continue with Google
          </Button>
        </div>
      </section>
    </main>
  );
}
