import { createAuthClient } from "better-auth/react"
import type { authOptions } from "@/lib/auth"

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL,
    $InferAuth: {} as unknown as typeof authOptions,
})

export const { signIn, signUp, useSession } = authClient;
