"use client"

import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useRouter } from "next/navigation"

interface LogoutButtonProps {
  isAdmin?: boolean
  variant?: "default" | "outline" | "ghost"
}

export function LogoutButton({ isAdmin = false, variant = "outline" }: LogoutButtonProps) {
  const router = useRouter()

  const handleLogout = () => {
    if (isAdmin) {
      localStorage.removeItem("adminAuth")
      router.push("/admin")
    } else {
      localStorage.removeItem("userAuth")
      router.push("/login")
    }
  }

  return (
    <Button variant={variant} onClick={handleLogout} size="sm">
      <LogOut className="h-4 w-4 mr-2" />
      Logout
    </Button>
  )
}
