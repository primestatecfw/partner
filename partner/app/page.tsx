"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import ContractEditor from "@/components/contract-editor"
import SavedContracts from "@/components/saved-contracts"
import LoginPage from "@/components/login-page"
import UserManagement from "@/components/user-management"
import { getCurrentUser, setCurrentUser, isOwner, type User } from "@/lib/auth"
import {
  Building2,
  Code,
  Users,
  ShieldAlert,
  Sparkles,
  FolderOpen,
  Moon,
  Sun,
  Crown,
  LogOut,
  Settings,
} from "lucide-react"

function PrimeStateLogo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className}>
      {/* Crown */}
      <path d="M30 50 L40 25 L50 40 L60 20 L70 40 L80 25 L90 50 L85 55 L35 55 Z" fill="#c9a227" />
      <circle cx="40" cy="25" r="4" fill="#f4d03f" />
      <circle cx="60" cy="20" r="5" fill="#f4d03f" />
      <circle cx="80" cy="25" r="4" fill="#f4d03f" />

      {/* Shield */}
      <path d="M35 55 L35 80 Q35 100 60 110 Q85 100 85 80 L85 55 Z" fill="#4C1D95" stroke="#7c3aed" strokeWidth="2" />

      {/* PS Letters */}
      <text x="60" y="88" textAnchor="middle" fill="#d8b4fe" fontSize="24" fontWeight="bold" fontFamily="Arial">
        PS
      </text>

      {/* Stars */}
      <circle cx="45" cy="65" r="2" fill="#f4d03f" />
      <circle cx="75" cy="65" r="2" fill="#f4d03f" />
    </svg>
  )
}

const contractTypes = [
  {
    id: "developer",
    title: "عقد مبرمج",
    titleEn: "Developer Contract",
    description: "عقد عمل أو مشروع مع مطور برمجيات",
    descriptionEn: "Work or project contract with a software developer",
    icon: Code,
    gradient: "from-cyan-500/20 to-blue-500/20",
    iconColor: "text-cyan-400",
    theme: "developer",
  },
  {
    id: "organization",
    title: "عقد مؤسسة",
    titleEn: "Organization Contract",
    description: "عقد شراكة أو تعاون مع مؤسسة",
    descriptionEn: "Partnership or cooperation contract with an organization",
    icon: Building2,
    gradient: "from-amber-500/20 to-yellow-500/20",
    iconColor: "text-amber-400",
    theme: "organization",
  },
  {
    id: "liability",
    title: "إخلاء مسؤولية",
    titleEn: "Liability Waiver",
    description: "وثيقة إخلاء مسؤولية للإدارة العليا",
    descriptionEn: "Liability waiver document for upper management",
    icon: ShieldAlert,
    gradient: "from-red-500/20 to-rose-500/20",
    iconColor: "text-red-400",
    theme: "liability",
  },
  {
    id: "management",
    title: "عقد إداري",
    titleEn: "Management Contract",
    description: "عقد إداري أو تنفيذي للإدارة",
    descriptionEn: "Administrative or executive management contract",
    icon: Users,
    gradient: "from-purple-500/20 to-violet-500/20",
    iconColor: "text-purple-400",
    theme: "management",
  },
]

export default function ContractsHome() {
  const [language, setLanguage] = useState<"ar" | "en">("ar")
  const [selectedType, setSelectedType] = useState<string>("")
  const [showSavedContracts, setShowSavedContracts] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(true)
  const [currentUser, setCurrentUserState] = useState<User | null>(null)
  const [showUserManagement, setShowUserManagement] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const isArabic = language === "ar"

  useEffect(() => {
    // التحقق من وجود جلسة مستخدم
    const user = getCurrentUser()
    setCurrentUserState(user)
    setIsLoading(false)
  }, [])

  const handleLogin = (user: User) => {
    setCurrentUserState(user)
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentUserState(null)
  }

  const selectedContract = contractTypes.find((c) => c.id === selectedType)

  const toggleSavedContracts = () => {
    setShowSavedContracts((prev) => !prev)
  }

  const theme = isDarkMode
    ? {
        bg: `radial-gradient(ellipse at 20% 0%, rgba(76, 29, 149, 0.25) 0%, transparent 50%),
             radial-gradient(ellipse at 80% 100%, rgba(124, 58, 237, 0.15) 0%, transparent 50%),
             radial-gradient(ellipse at 50% 50%, rgba(88, 28, 135, 0.1) 0%, transparent 70%),
             linear-gradient(180deg, #0a0612 0%, #0f0a1a 50%, #0a0612 100%)`,
        headerBg: "rgba(10, 6, 18, 0.9)",
        textPrimary: "#f5f3f8",
        textSecondary: "#a89fb5",
        cardBg: "rgba(26, 20, 40, 0.95)",
        border: "rgba(124, 58, 237, 0.3)",
      }
    : {
        bg: `radial-gradient(ellipse at 20% 0%, rgba(76, 29, 149, 0.1) 0%, transparent 50%),
             radial-gradient(ellipse at 80% 100%, rgba(124, 58, 237, 0.08) 0%, transparent 50%),
             linear-gradient(180deg, #f8f7ff 0%, #ffffff 50%, #f8f7ff 100%)`,
        headerBg: "rgba(255, 255, 255, 0.95)",
        textPrimary: "#1e1b4b",
        textSecondary: "#6b7280",
        cardBg: "rgba(255, 255, 255, 0.98)",
        border: "rgba(124, 58, 237, 0.2)",
      }

  // عرض شاشة التحميل
  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, rgba(76, 29, 149, 0.25) 0%, transparent 50%),
                       linear-gradient(180deg, #0a0612 0%, #0f0a1a 50%, #0a0612 100%)`,
        }}
      >
        <PrimeStateLogo className="h-24 w-24 animate-pulse" />
      </div>
    )
  }

  // عرض صفحة تسجيل الدخول إذا لم يكن هناك مستخدم
  if (!currentUser) {
    return <LoginPage onLogin={handleLogin} />
  }

  return (
    <main className="min-h-screen" dir={isArabic ? "rtl" : "ltr"} style={{ background: theme.bg }}>
      {showSavedContracts && <SavedContracts isArabic={isArabic} onClose={toggleSavedContracts} />}
      {showUserManagement && <UserManagement isArabic={isArabic} onClose={() => setShowUserManagement(false)} />}

      {/* Header */}
      <div
        className="border-b sticky top-0 z-50"
        style={{
          borderColor: theme.border,
          background: theme.headerBg,
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="mx-auto max-w-7xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo & Title */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div
                  className="absolute inset-0 blur-xl opacity-60"
                  style={{ background: "radial-gradient(circle, rgba(124, 58, 237, 0.5) 0%, transparent 70%)" }}
                />
                <PrimeStateLogo className="h-16 w-16 relative" />
              </div>
              <div>
                <h1
                  className="text-xl font-bold flex items-center gap-2"
                  style={{
                    background: "linear-gradient(135deg, #c9a227 0%, #f4d03f 50%, #c9a227 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  <Crown className="h-5 w-5 text-amber-400" />
                  Prime State CFW
                </h1>
                <p className="text-xs" style={{ color: theme.textSecondary }}>
                  {isArabic ? "المؤسسة القانونية للرياضات الإلكترونية" : "Legal Esports Organization"}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              {/* User Info */}
              <div
                className="flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{
                  background: isOwner() ? "rgba(201, 162, 39, 0.15)" : "rgba(124, 58, 237, 0.15)",
                  border: isOwner() ? "1px solid rgba(201, 162, 39, 0.3)" : `1px solid ${theme.border}`,
                }}
              >
                {isOwner() && <Crown className="h-4 w-4 text-amber-400" />}
                <span className="text-sm font-medium" style={{ color: theme.textPrimary }}>
                  {currentUser.fullName}
                </span>
                {isOwner() && (
                  <span
                    className="text-xs px-2 py-0.5 rounded-full"
                    style={{ background: "rgba(201, 162, 39, 0.2)", color: "#f4d03f" }}
                  >
                    Full Access
                  </span>
                )}
              </div>

              {/* Admin Settings */}
              {isOwner() && (
                <Button
                  onClick={() => setShowUserManagement(true)}
                  variant="outline"
                  size="icon"
                  className="rounded-xl"
                  style={{
                    background: "rgba(201, 162, 39, 0.15)",
                    border: "1px solid rgba(201, 162, 39, 0.3)",
                    color: "#f4d03f",
                  }}
                >
                  <Settings className="h-4 w-4" />
                </Button>
              )}

              <Button
                onClick={() => setIsDarkMode(!isDarkMode)}
                variant="outline"
                size="icon"
                className="rounded-xl"
                style={{
                  background: isDarkMode ? "rgba(124, 58, 237, 0.15)" : "rgba(124, 58, 237, 0.08)",
                  border: `1px solid ${theme.border}`,
                  color: isDarkMode ? "#d8b4fe" : "#7c3aed",
                }}
              >
                {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </Button>

              <Button
                onClick={toggleSavedContracts}
                variant="outline"
                className="gap-2 bg-transparent"
                style={{
                  background: showSavedContracts ? "rgba(34, 197, 94, 0.3)" : "rgba(34, 197, 94, 0.1)",
                  border: showSavedContracts ? "1px solid rgba(34, 197, 94, 0.6)" : "1px solid rgba(34, 197, 94, 0.3)",
                  color: "#22c55e",
                  boxShadow: showSavedContracts ? "0 0 15px rgba(34, 197, 94, 0.3)" : "none",
                }}
              >
                <FolderOpen className="h-4 w-4" />
                {isArabic ? "العقود المحفوظة" : "Saved"}
              </Button>

              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger
                  className="w-[200px] border-0"
                  style={{
                    background: isDarkMode ? "rgba(124, 58, 237, 0.15)" : "rgba(124, 58, 237, 0.08)",
                    border: `1px solid ${theme.border}`,
                    color: theme.textPrimary,
                  }}
                >
                  <SelectValue placeholder={isArabic ? "اختر نوع العقد" : "Select contract type"} />
                </SelectTrigger>
                <SelectContent>
                  {contractTypes.map((type) => (
                    <SelectItem key={type.id} value={type.id}>
                      <div className="flex items-center gap-2">
                        <type.icon className={`h-4 w-4 ${type.iconColor}`} />
                        <span>{isArabic ? type.title : type.titleEn}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Language Switcher */}
              <div
                className="flex items-center gap-1 p-1 rounded-xl"
                style={{
                  background: isDarkMode ? "rgba(124, 58, 237, 0.15)" : "rgba(124, 58, 237, 0.08)",
                  border: `1px solid ${theme.border}`,
                }}
              >
                <button
                  onClick={() => setLanguage("ar")}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: isArabic ? "linear-gradient(135deg, #7c3aed, #4C1D95)" : "transparent",
                    color: isArabic ? "#fff" : theme.textSecondary,
                    boxShadow: isArabic ? "0 4px 15px rgba(124, 58, 237, 0.5)" : "none",
                  }}
                >
                  العربية
                </button>
                <button
                  onClick={() => setLanguage("en")}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{
                    background: !isArabic ? "linear-gradient(135deg, #7c3aed, #4C1D95)" : "transparent",
                    color: !isArabic ? "#fff" : theme.textSecondary,
                    boxShadow: !isArabic ? "0 4px 15px rgba(124, 58, 237, 0.5)" : "none",
                  }}
                >
                  English
                </button>
              </div>

              {/* Logout */}
              <Button
                onClick={handleLogout}
                variant="outline"
                size="icon"
                className="rounded-xl bg-transparent"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  color: "#fca5a5",
                }}
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      {!selectedType ? (
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-16 relative">
            <div
              className="absolute inset-0 blur-3xl opacity-40"
              style={{
                background: "radial-gradient(circle at center, rgba(124, 58, 237, 0.4) 0%, transparent 60%)",
              }}
            />
            <div className="relative">
              <PrimeStateLogo className="h-32 w-32 mx-auto mb-6" />
              <div className="flex items-center justify-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-amber-400" />
                <span className="text-sm font-medium" style={{ color: "#c9a227" }}>
                  {isArabic ? "المؤسسة القانونية للرياضات الإلكترونية" : "Legal Esports Organization"}
                </span>
                <Sparkles className="h-5 w-5 text-amber-400" />
              </div>
              <h2
                className="text-4xl md:text-5xl font-bold mb-4"
                style={{
                  background: isDarkMode
                    ? "linear-gradient(135deg, #f5f3f8 0%, #d8b4fe 50%, #f5f3f8 100%)"
                    : "linear-gradient(135deg, #1e1b4b 0%, #7c3aed 50%, #1e1b4b 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {isArabic ? `مرحباً ${currentUser.fullName}` : `Welcome ${currentUser.fullName}`}
              </h2>
              <p className="text-lg max-w-2xl mx-auto" style={{ color: theme.textSecondary }}>
                {isArabic
                  ? "اختر نوع العقد المناسب لبدء إنشاء عقدك القانوني الرسمي"
                  : "Choose the appropriate contract type to start creating your official legal contract"}
              </p>
            </div>
          </div>

          {/* Contract Type Cards */}
          <div className="grid gap-6 md:grid-cols-2">
            {contractTypes.map((type) => (
              <Card
                key={type.id}
                className="cursor-pointer transition-all duration-300 group overflow-hidden"
                onClick={() => setSelectedType(type.id)}
                style={{
                  background: theme.cardBg,
                  border: `1px solid ${theme.border}`,
                  boxShadow: isDarkMode ? "0 4px 30px rgba(0, 0, 0, 0.4)" : "0 4px 20px rgba(0, 0, 0, 0.1)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.border = "1px solid rgba(124, 58, 237, 0.6)"
                  e.currentTarget.style.transform = "translateY(-4px)"
                  e.currentTarget.style.boxShadow = "0 20px 40px rgba(124, 58, 237, 0.3)"
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.border = `1px solid ${theme.border}`
                  e.currentTarget.style.transform = "translateY(0)"
                  e.currentTarget.style.boxShadow = isDarkMode
                    ? "0 4px 30px rgba(0, 0, 0, 0.4)"
                    : "0 4px 20px rgba(0, 0, 0, 0.1)"
                }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${type.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />
                <CardHeader className="relative">
                  <div className="flex items-center gap-4">
                    <div
                      className="p-3 rounded-xl transition-all duration-300"
                      style={{
                        background: "rgba(124, 58, 237, 0.2)",
                        border: `1px solid ${theme.border}`,
                      }}
                    >
                      <type.icon className={`h-7 w-7 ${type.iconColor}`} />
                    </div>
                    <CardTitle className="text-xl" style={{ color: theme.textPrimary }}>
                      {isArabic ? type.title : type.titleEn}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="relative">
                  <p className="text-sm mb-6" style={{ color: theme.textSecondary }}>
                    {isArabic ? type.description : type.descriptionEn}
                  </p>
                  <Button
                    className="w-full transition-all duration-300"
                    style={{
                      background: "linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(76, 29, 149, 0.2))",
                      border: `1px solid ${theme.border}`,
                      color: isDarkMode ? "#d8b4fe" : "#7c3aed",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = "linear-gradient(135deg, #7c3aed, #4C1D95)"
                      e.currentTarget.style.color = "#fff"
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background =
                        "linear-gradient(135deg, rgba(124, 58, 237, 0.2), rgba(76, 29, 149, 0.2))"
                      e.currentTarget.style.color = isDarkMode ? "#d8b4fe" : "#7c3aed"
                    }}
                  >
                    {isArabic ? "اختيار هذا العقد" : "Select This Contract"}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Features */}
          <div className="mt-16 grid grid-cols-3 gap-6 text-center">
            {[
              {
                icon: "🎮",
                title: isArabic ? "للرياضات الإلكترونية" : "For Esports",
                desc: isArabic ? "متخصصون" : "Specialized",
              },
              {
                icon: "⚡",
                title: isArabic ? "سريع وسهل" : "Fast & Easy",
                desc: isArabic ? "دقائق فقط" : "Just minutes",
              },
              {
                icon: "👑",
                title: isArabic ? "عقود رسمية" : "Official Contracts",
                desc: isArabic ? "معتمدة" : "Certified",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl"
                style={{
                  background: isDarkMode ? "rgba(124, 58, 237, 0.1)" : "rgba(124, 58, 237, 0.05)",
                  border: `1px solid ${theme.border}`,
                }}
              >
                <div className="text-3xl mb-3">{feature.icon}</div>
                <h3 className="font-bold mb-1" style={{ color: theme.textPrimary }}>
                  {feature.title}
                </h3>
                <p className="text-sm" style={{ color: theme.textSecondary }}>
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <ContractEditor
          config={{
            title: selectedContract?.title || "",
            titleEn: selectedContract?.titleEn || "",
            description: selectedContract?.description || "",
            descriptionEn: selectedContract?.descriptionEn || "",
          }}
          contractType={selectedType}
          language={language}
          onBack={() => setSelectedType("")}
          currentUser={currentUser}
        />
      )}
    </main>
  )
}
