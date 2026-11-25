"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

import { signIn } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  AlertCircle,
  Eye,
  EyeOff,
  Mail,
  Lock,
  ArrowLeft,
} from "lucide-react"

export default function SignInPage() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setLoading(true)

    const { error: err } = await signIn.email({
      email,
      password,
      callbackURL: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/`,
    })

    if (err) {
      setError(err.message ?? "Unable to sign in. Please try again.")
      setLoading(false)
      return
    }

    router.push("/")
  }
  console.log("Email and Password:", email, password )

  async function handleSignInWithGoogle() {
    setError("")
    setLoading(true)
    await signIn.social({ provider: "google", callbackURL: `${process.env.NEXT_PUBLIC_BETTER_AUTH_URL}/` })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-black px-4 sm:px-6 lg:px-8 pb-24 dark">
      <button
        onClick={() => router.back()}
        className="absolute top-6 left-6 text-slate-400 hover:text-violet-400 transition-colors"
        aria-label="Go back"
      >
        <ArrowLeft className="h-5 w-5" />
      </button>

      <div className="w-full max-w-sm">
        

        <div className="bg-slate-900 border border-violet-500/30 rounded-3xl shadow-2xl p-8 dark:border-violet-400">
          <div className="text-center mb-2">
            <Link href="/" className="mb-3 flex items-center justify-center gap-1">
              <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">
                hire
              </span>
              <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500">
                loop
              </span>
            </Link>
            <h2 className="mb-1 text-3xl font-bold text-slate-100">Welcome back</h2>
            <p className="text-sm text-slate-400">
              Sign in to continue your job hunt.
            </p>
          </div>

          {error && (
            <div
              className="mb-6 rounded-lg border border-destructive/20 bg-destructive/50 px-4 py-3 text-sm text-destructive"
              role="alert"
            >
              <AlertCircle className="mr-2 h-4 w-4 shrink-0" aria-hidden="true" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                Email address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  disabled={loading}
                  className="flex w-full rounded-lg border border-violet-500/30 bg-slate-950 pl-9 pr-3 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 disabled:opacity-50 disabled:pointer-events-none"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                  Password
                </label>
                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-violet-400 hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  disabled={loading}
                  className="flex w-full rounded-lg border border-violet-500/30 bg-slate-950 pl-9 pr-10 py-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 disabled:opacity-50 disabled:pointer-events-none"
                  placeholder="••••••••"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={loading}
                  className="absolute inset-y-0 right-2 pr-2 flex items-center text-slate-500 hover:text-slate-300 disabled:opacity-50 disabled:pointer-events-none"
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

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 text-white hover:from-blue-600 hover:to-cyan-600 shadow-lg py-3 text-sm font-semibold"
              disabled={loading}
            >
              {loading ? "Signing in..." : (
                <>
                  Sign in <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                </>
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            New to HireLoop?{" "}
            <Link
              href="/sign-up"
              className="font-medium text-violet-400 hover:underline"
            >
              Create an account
            </Link>
          </p>

          <div className="mt-6 relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-violet-500/20"></span>
            </div>
            <div className="relative flex justify-center text-xs uppercase font-semibold tracking-wider text-slate-500">
              <span className="px-2 bg-slate-900">Or continue with</span>
            </div>
          </div>

          <div className="mt-6">
            <Button
              variant="outline"
              onClick={handleSignInWithGoogle}
              disabled={loading}
              className="w-full text-sm border-violet-500/30 hover:bg-violet-500/10"
            >
              Google
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
