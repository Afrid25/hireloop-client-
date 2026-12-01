"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

import { authClient, signIn, signUp } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  ArrowLeft,
} from "lucide-react"

export default function SignUpPage() {
  interface SignUpData {
    name: string
    email: string
    password: string
    role: "seeker" | "recruiter" | "admin"
    image?: string
  }

  const handleSignUp = async (data: SignUpData) => {
    const { data: signUpResponse, error } = await authClient.signUp.email({
      name: data.name, // requiered, The name of the user.
      email: data.email, // required, The email address of the user.
      password: data.password, // required, The password of the user. It should be at least 8 characters long and max 128 by default.
      role: data.role, // The role of the user (seeker, recruiter or admin).
      image: data.image, // An optional profile image of the user.
      callbackURL: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/`, // An optional URL to redirect to after the user signs up.
    } as Parameters<typeof authClient.signUp.email>[0] & {
      role: "seeker" | "recruiter" | "admin"
    })

    console.log("Sign Up Response:", signUpResponse, error)
  }

  const router = useRouter()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [role, setRole] = useState<"seeker" | "recruiter" | "admin">("seeker")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")

    if (password !== confirmPassword) {
      setError("Passwords do not match")
      return
    }

    setLoading(true)

    const { error: err } = await signUp.email({
      name,
      email,
      password,
      role,
      callbackURL: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/`,
    } as Parameters<typeof signUp.email>[0] & {
      role: "seeker" | "recruiter" | "admin"
    })

    if (err) {
      setError(err.message ?? "Unable to create account. Please try again.")
      setLoading(false)
      return
    }
    router.push("/")
  }

  async function handleSignUpWithGoogle() {
    setError("")
    setLoading(true)
    await signIn.social({ provider: "google", callbackURL: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/` })
  }

  return (
    <div className="dark flex min-h-screen flex-col items-center justify-center bg-black px-4 pb-24 sm:px-6 lg:px-8">
      <button
        onClick={() => router.back()}
        className="absolute top-6 left-6 text-slate-400 transition-colors hover:text-violet-400"
        aria-label="Go back"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <div className="w-full max-w-sm">
        <div className="rounded-3xl border border-violet-500/30 bg-slate-900 p-8 shadow-2xl dark:border-violet-400">
          <div className="mb-2 text-center">
            <Link href="/">
              <div className="mb-3 flex items-center justify-center gap-1">
                <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 bg-clip-text text-3xl font-bold text-transparent">
                  hire
                </span>
                <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-3xl font-bold text-transparent">
                  loop
                </span>
              </div>
            </Link>
            <h2 className="mb-1 text-3xl font-bold text-slate-100">
              Create an account
            </h2>
            <p className="text-sm text-slate-400">
              Join Hireloop to find your next opportunity
            </p>
          </div>

          {error && (
            <div
              className="mb-6 rounded-lg border border-destructive/20 bg-destructive/50 px-4 py-3 text-sm text-destructive"
              role="alert"
            >
              <AlertCircle
                className="mr-2 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="block text-sm font-medium text-slate-300"
              >
                Full name
              </label>
              <div className="relative">
                <User
                  className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  disabled={loading}
                  className="flex w-full rounded-lg border border-violet-500/30 bg-slate-950 py-3 pr-3 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                  placeholder="John Doe"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-300"
              >
                Email address
              </label>
              <div className="relative">
                <Mail
                  className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={loading}
                  className="flex w-full rounded-lg border border-violet-500/30 bg-slate-950 py-3 pr-3 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-300"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  className="flex w-full rounded-lg border border-violet-500/30 bg-slate-950 py-3 pr-10 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute inset-y-0 right-2 flex items-center pr-2 text-slate-500 hover:text-slate-300 disabled:pointer-events-none disabled:opacity-50"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="confirm-password"
                className="block text-sm font-medium text-slate-300"
              >
                Confirm password
              </label>
              <div className="relative">
                <Lock
                  className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="confirm-password"
                  name="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  autoComplete="new-password"
                  required
                  disabled={loading}
                  className="flex w-full rounded-lg border border-violet-500/30 bg-slate-950 py-3 pr-10 pl-9 text-sm text-slate-100 placeholder:text-slate-500 focus:border-violet-500 focus:ring-2 focus:ring-violet-500 focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  disabled={loading}
                  className="absolute inset-y-0 right-2 flex items-center pr-2 text-slate-500 hover:text-slate-300 disabled:pointer-events-none disabled:opacity-50"
                  aria-label={
                    showConfirmPassword ? "Hide password" : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="role"
                className="block text-sm font-medium text-slate-300"
              >
                I am a
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["seeker", "recruiter", "admin"].map((option) => (
                  <label
                    key={option}
                    htmlFor={`role-${option}`}
                    className="flex flex-col items-center justify-center rounded-lg border py-3 text-sm text-slate-300 transition-colors hover:border-violet-500 hover:text-slate-100"
                  >
                    <input
                      id={`role-${option}`}
                      name="role"
                      type="radio"
                      value={option}
                      checked={role === option}
                      onChange={() =>
                        setRole(option as "seeker" | "recruiter" | "admin")
                      }
                      className="sr-only peer"
                    />
                    <span className={`
                      mt-2 text-${
                        role === option ? "violet-400 font-semibold" : "slate-500"
                      }
                    `}>
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 py-3 text-sm font-semibold text-white shadow-lg hover:from-blue-600 hover:to-cyan-600"
              disabled={loading}
            >
              {loading ? (
                "Creating account..."
              ) : (
                <>
                  Create account{" "}
                  <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link
              href="/sign-in"
              className="font-medium text-violet-400 hover:underline"
            >
              Sign in
            </Link>
          </p>

          <div className="relative mt-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-violet-500/20"></span>
            </div>
            <div className="relative flex justify-center text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <span className="bg-slate-900 px-2">Or continue with</span>
            </div>
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              onClick={handleSignUpWithGoogle}
              disabled={loading}
              className="w-full border-violet-500/30 text-sm hover:bg-violet-500/10"
            >
              Google
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
