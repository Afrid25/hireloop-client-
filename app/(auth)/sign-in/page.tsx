"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"

import { signIn } from "@/lib/auth-client"
import { Button } from "@/components/ui/button"
import { ArrowRight, AlertCircle, Eye, EyeOff } from "lucide-react"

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
      callbackURL: "/",
    })

    if (err) {
      setError(err.message ?? "Unable to sign in. Please try again.")
      setLoading(false)
      return
    }

    router.push("/")
  }
  
  async function handleSignInWithGoogle() {
    setError("")
    setLoading(true)
    await signIn.social({ provider: "google", callbackURL: "/" })
  }


//   console.log("SignInPage rendered") // Debugging line to check if the component is rendering

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 sm:px-6 lg:px-8 pb-24">
      <div className="w-full max-w-sm">
        <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-violet-600">
          <span className="text-white font-bold tracking-tight">H</span>
        </div>
        <h2 className="mb-1 text-2xl font-bold text-slate-900">Welcome back</h2>
        <p className="mb-8 text-sm text-slate-600">
          Sign in to your Hireloop account
        </p>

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
            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              disabled={loading}
              className="flex w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 disabled:opacity-50 disabled:pointer-events-none"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                disabled={loading}
                className="flex w-full rounded-lg border border-slate-300 bg-white pr-10 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-violet-500 disabled:opacity-50 disabled:pointer-events-none"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                disabled={loading}
                className="absolute inset-y-0 right-0 pr-2 flex items-center text-slate-400 hover:text-slate-600 disabled:opacity-50 disabled:pointer-events-none"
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
            className="w-full bg-violet-600 text-white hover:bg-violet-700"
            disabled={loading}
          >
            {loading ? "Signing in..." : (
              <>
                Sign in <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </>
            )}
          </Button>
        </form>

        <div className="mt-10 relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-300"></span>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-semibold tracking-wider text-slate-400">
            <span className="px-2 bg-slate-50">Or continue with</span>
          </div>
        </div>

        <div className="mt-6">
          <Button
            variant="outline"
            onClick={handleSignInWithGoogle}
            disabled={loading}
            className="w-full text-sm border-slate-300 hover:bg-slate-100"
          >
            Google
          </Button>
        </div>

        <p className="mt-10 text-center text-sm text-slate-600">
          Don&apos;t have an account?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-violet-600 hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  )
}
