"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { useStore } from "@/lib/store"
import { LoginForm } from "@/components/auth/login-form"

export default function Page() {
  const router = useRouter()
  const { isAuthenticated } = useStore()

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/home")
    }
  }, [isAuthenticated, router])

  return <LoginForm />
}
