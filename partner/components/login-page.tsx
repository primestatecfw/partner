"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { authenticateUser, setCurrentUser, type User } from "@/lib/auth"
import { Lock, UserIcon, Eye, EyeOff, Crown, AlertCircle } from "lucide-react"

function PrimeStateLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className}>
      <path d="M30 50 L40 25 L50 40 L60 20 L70 40 L80 25 L90 50 L85 55 L35 55 Z" fill="#c9a227" />
      <circle cx="40" cy="25" r="4" fill="#f4d03f" />
      <circle cx="60" cy="20" r="5" fill="#f4d03f" />
      <circle cx="80" cy="25" r="4" fill="#f4d03f" />
      <path d="M35 55 L35 80 Q35 100 60 110 Q85 100 85 80 L85 55 Z" fill="#4C1D95" stroke="#7c3aed" strokeWidth="2" />
      <text x="60" y="88" textAnchor="middle" fill="#d8b4fe" fontSize="24" fontWeight="bold" fontFamily="Arial">
        PS
      </text>
      <circle cx="45" cy="65" r="2" fill="#f4d03f" />
      <circle cx="75" cy="65" r="2" fill="#f4d03f" />
    </svg>
  )
}

interface LoginPageProps {
  onLogin: (user: User) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setIsLoading(true)

    // تأخير بسيط للمظهر
    await new Promise((resolve) => setTimeout(resolve, 500))

    const user = authenticateUser(username, password)
    if (user) {
      setCurrentUser(user)
      onLogin(user)
    } else {
      setError("اسم المستخدم أو كلمة المرور غير صحيحة")
    }
    setIsLoading(false)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center p-4"
      dir="rtl"
      style={{
        background: `radial-gradient(ellipse at 20% 0%, rgba(76, 29, 149, 0.25) 0%, transparent 50%),
                     radial-gradient(ellipse at 80% 100%, rgba(124, 58, 237, 0.15) 0%, transparent 50%),
                     radial-gradient(ellipse at 50% 50%, rgba(88, 28, 135, 0.1) 0%, transparent 70%),
                     linear-gradient(180deg, #0a0612 0%, #0f0a1a 50%, #0a0612 100%)`,
      }}
    >
      <Card
        className="w-full max-w-md"
        style={{
          background: "rgba(26, 20, 40, 0.95)",
          border: "1px solid rgba(124, 58, 237, 0.3)",
          boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 40px rgba(124, 58, 237, 0.2)",
        }}
      >
        <CardHeader className="text-center pb-2">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div
                className="absolute inset-0 blur-xl opacity-60"
                style={{ background: "radial-gradient(circle, rgba(124, 58, 237, 0.5) 0%, transparent 70%)" }}
              />
              <PrimeStateLogo className="h-24 w-24 relative" />
            </div>
          </div>
          <CardTitle
            className="text-2xl font-bold flex items-center justify-center gap-2"
            style={{
              background: "linear-gradient(135deg, #c9a227 0%, #f4d03f 50%, #c9a227 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            <Crown className="h-6 w-6 text-amber-400" />
            Prime State CFW
          </CardTitle>
          <p className="text-sm mt-2" style={{ color: "#a89fb5" }}>
            المؤسسة القانونية للرياضات الإلكترونية
          </p>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div
                className="flex items-center gap-2 p-3 rounded-xl text-sm"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  color: "#fca5a5",
                }}
              >
                <AlertCircle className="h-4 w-4" />
                {error}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="username" className="text-sm font-medium" style={{ color: "#f5f3f8" }}>
                اسم المستخدم
              </Label>
              <div className="relative">
                <UserIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: "#a89fb5" }} />
                <Input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="أدخل اسم المستخدم"
                  required
                  className="pr-10 py-6 rounded-xl"
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(124, 58, 237, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium" style={{ color: "#f5f3f8" }}>
                كلمة المرور
              </Label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5" style={{ color: "#a89fb5" }} />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="أدخل كلمة المرور"
                  required
                  className="pr-10 pl-10 py-6 rounded-xl"
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(124, 58, 237, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 -translate-y-1/2"
                  style={{ color: "#a89fb5" }}
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading || !username || !password}
              className="w-full py-6 rounded-xl text-base font-semibold transition-all"
              style={{
                background:
                  username && password ? "linear-gradient(135deg, #7c3aed, #4C1D95)" : "rgba(100, 100, 100, 0.3)",
                color: username && password ? "#fff" : "#666",
                boxShadow: username && password ? "0 10px 30px rgba(124, 58, 237, 0.4)" : "none",
              }}
            >
              {isLoading ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
            </Button>
          </form>

          <div
            className="mt-6 p-4 rounded-xl text-center"
            style={{
              background: "rgba(124, 58, 237, 0.1)",
              border: "1px solid rgba(124, 58, 237, 0.2)",
            }}
          >
            <p className="text-xs" style={{ color: "#a89fb5" }}>
              للحصول على حساب، تواصل مع إدارة Prime State CFW
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
