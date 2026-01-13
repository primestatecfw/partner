"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { getUsers, saveUser, deleteUser, isOwner, type User } from "@/lib/auth"
import { Users, Plus, Trash2, Shield, UserIcon, X, Crown, AlertTriangle, Check } from "lucide-react"

interface UserManagementProps {
  isArabic: boolean
  onClose: () => void
}

export default function UserManagement({ isArabic, onClose }: UserManagementProps) {
  const [users, setUsers] = useState<User[]>([])
  const [showAddUser, setShowAddUser] = useState(false)
  const [newUsername, setNewUsername] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [newFullName, setNewFullName] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  useEffect(() => {
    setUsers(getUsers())
  }, [])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose()
      }
    }
    window.addEventListener("keydown", handleEscape)
    return () => window.removeEventListener("keydown", handleEscape)
  }, [onClose])

  const handleAddUser = () => {
    setError("")
    setSuccess("")

    if (!newUsername || !newPassword || !newFullName) {
      setError(isArabic ? "جميع الحقول مطلوبة" : "All fields are required")
      return
    }

    if (newPassword.length < 6) {
      setError(isArabic ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل" : "Password must be at least 6 characters")
      return
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      username: newUsername,
      password: newPassword,
      fullName: newFullName,
      role: "user",
      createdAt: new Date().toISOString(),
    }

    const saved = saveUser(newUser)
    if (saved) {
      setUsers(getUsers())
      setNewUsername("")
      setNewPassword("")
      setNewFullName("")
      setShowAddUser(false)
      setSuccess(isArabic ? "تم إضافة المستخدم بنجاح" : "User added successfully")
      setTimeout(() => setSuccess(""), 3000)
    } else {
      setError(isArabic ? "اسم المستخدم موجود مسبقاً" : "Username already exists")
    }
  }

  const handleDeleteUser = (userId: string) => {
    const deleted = deleteUser(userId)
    if (deleted) {
      setUsers(getUsers())
      setDeleteConfirm(null)
      setSuccess(isArabic ? "تم حذف المستخدم بنجاح" : "User deleted successfully")
      setTimeout(() => setSuccess(""), 3000)
    }
  }

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOwner()) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: "rgba(10, 6, 18, 0.95)" }}
        onClick={handleBackdropClick}
      >
        <Card
          className="max-w-md"
          style={{
            background: "rgba(26, 20, 40, 0.95)",
            border: "1px solid rgba(239, 68, 68, 0.3)",
          }}
        >
          <CardContent className="p-6 text-center">
            <Shield className="h-16 w-16 mx-auto mb-4" style={{ color: "#ef4444" }} />
            <h2 className="text-xl font-bold mb-2" style={{ color: "#fca5a5" }}>
              {isArabic ? "غير مصرح" : "Unauthorized"}
            </h2>
            <p className="mb-4" style={{ color: "#a89fb5" }}>
              {isArabic
                ? "هذه الصفحة متاحة فقط لمالك النظام (Full Access)"
                : "This page is only available for system owner (Full Access)"}
            </p>
            <Button onClick={onClose} style={{ background: "linear-gradient(135deg, #7c3aed, #4C1D95)" }}>
              {isArabic ? "رجوع" : "Go Back"}
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div
      className="fixed inset-0 z-50 overflow-auto"
      style={{ background: "rgba(10, 6, 18, 0.95)", backdropFilter: "blur(12px)" }}
      onClick={handleBackdropClick}
    >
      <div className="max-w-4xl mx-auto p-6" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <div
              className="p-3 rounded-xl"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #4C1D95)",
              }}
            >
              <Users className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold" style={{ color: "#f5f3f8" }}>
                {isArabic ? "إدارة المستخدمين" : "User Management"}
              </h2>
              <p className="text-sm" style={{ color: "#a89fb5" }}>
                {isArabic ? `إجمالي المستخدمين: ${users.length}` : `Total Users: ${users.length}`}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setShowAddUser(true)}
              className="gap-2"
              style={{
                background: "linear-gradient(135deg, #22c55e, #16a34a)",
                color: "#fff",
              }}
            >
              <Plus className="h-4 w-4" />
              {isArabic ? "إضافة مستخدم" : "Add User"}
            </Button>
            <Button
              onClick={onClose}
              className="rounded-full gap-2 px-4"
              style={{
                background: "linear-gradient(135deg, #ef4444, #dc2626)",
                color: "#fff",
              }}
            >
              <X className="h-5 w-5" />
              {isArabic ? "إغلاق" : "Close"}
            </Button>
          </div>
        </div>

        {/* Success/Error Messages */}
        {success && (
          <div
            className="mb-4 p-3 rounded-xl flex items-center gap-2"
            style={{
              background: "rgba(34, 197, 94, 0.1)",
              border: "1px solid rgba(34, 197, 94, 0.3)",
              color: "#86efac",
            }}
          >
            <Check className="h-4 w-4" />
            {success}
          </div>
        )}

        <Card
          className="mb-6"
          style={{
            background: "rgba(26, 20, 40, 0.6)",
            border: "1px solid rgba(124, 58, 237, 0.2)",
          }}
        >
          <CardContent className="p-4">
            <h3 className="font-bold mb-3" style={{ color: "#d8b4fe" }}>
              {isArabic ? "نظام الصلاحيات:" : "Permissions System:"}
            </h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <Crown className="h-4 w-4 mt-1" style={{ color: "#f4d03f" }} />
                <div>
                  <span className="font-bold" style={{ color: "#f4d03f" }}>
                    {isArabic ? "مالك النظام (Full Access)" : "System Owner (Full Access)"}
                  </span>
                  <p style={{ color: "#a89fb5" }}>
                    {isArabic
                      ? "أنت فقط • إضافة/حذف مستخدمين • رؤية كل العقود • كل الصلاحيات"
                      : "You only • Add/delete users • View all contracts • Full access"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <UserIcon className="h-4 w-4 mt-1" style={{ color: "#d8b4fe" }} />
                <div>
                  <span className="font-bold" style={{ color: "#d8b4fe" }}>
                    {isArabic ? "المستخدمين اللي تضيفهم" : "Users You Add"}
                  </span>
                  <p style={{ color: "#a89fb5" }}>
                    {isArabic
                      ? "يقدرون يسوون عقود • يشوفون عقودهم فقط • ما يقدرون يضيفون حسابات"
                      : "Can create contracts • View own contracts only • Cannot add users"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Add User Modal - Removed role selection */}
        {showAddUser && (
          <Card
            className="mb-6"
            style={{
              background: "rgba(26, 20, 40, 0.95)",
              border: "1px solid rgba(124, 58, 237, 0.3)",
            }}
          >
            <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(124, 58, 237, 0.2)" }}>
              <CardTitle className="text-base flex items-center gap-2" style={{ color: "#d8b4fe" }}>
                <Plus className="h-5 w-5" />
                {isArabic ? "إضافة مستخدم جديد" : "Add New User"}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              {error && (
                <div
                  className="p-3 rounded-xl flex items-center gap-2 text-sm"
                  style={{
                    background: "rgba(239, 68, 68, 0.1)",
                    border: "1px solid rgba(239, 68, 68, 0.3)",
                    color: "#fca5a5",
                  }}
                >
                  <AlertTriangle className="h-4 w-4" />
                  {error}
                </div>
              )}

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label style={{ color: "#f5f3f8" }}>{isArabic ? "الاسم الكامل" : "Full Name"}</Label>
                  <Input
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    placeholder={isArabic ? "الاسم الكامل" : "Full name"}
                    className="rounded-xl"
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label style={{ color: "#f5f3f8" }}>{isArabic ? "اسم المستخدم" : "Username"}</Label>
                  <Input
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    placeholder={isArabic ? "اسم المستخدم" : "Username"}
                    className="rounded-xl"
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label style={{ color: "#f5f3f8" }}>{isArabic ? "كلمة المرور" : "Password"}</Label>
                  <Input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder={isArabic ? "كلمة المرور" : "Password"}
                    className="rounded-xl"
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(124, 58, 237, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
              </div>

              <div
                className="p-3 rounded-xl text-sm"
                style={{
                  background: "rgba(124, 58, 237, 0.1)",
                  border: "1px solid rgba(124, 58, 237, 0.2)",
                  color: "#a89fb5",
                }}
              >
                {isArabic
                  ? "المستخدم الجديد سيقدر يسوي عقود ويشوف عقوده فقط، ولن يستطيع إضافة مستخدمين آخرين."
                  : "The new user will be able to create contracts and view only their own contracts. They won't be able to add other users."}
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={() => {
                    setShowAddUser(false)
                    setError("")
                  }}
                  className="flex-1"
                  style={{
                    background: "rgba(124, 58, 237, 0.1)",
                    border: "1px solid rgba(124, 58, 237, 0.3)",
                    color: "#d8b4fe",
                  }}
                >
                  {isArabic ? "إلغاء" : "Cancel"}
                </Button>
                <Button
                  onClick={handleAddUser}
                  className="flex-1 gap-2"
                  style={{
                    background: "linear-gradient(135deg, #22c55e, #16a34a)",
                    color: "#fff",
                  }}
                >
                  <Plus className="h-4 w-4" />
                  {isArabic ? "إضافة" : "Add"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Users List - Updated to show owner vs user */}
        <div className="space-y-3">
          {users.map((user) => (
            <Card
              key={user.id}
              style={{
                background: "rgba(26, 20, 40, 0.8)",
                border:
                  user.role === "owner" ? "1px solid rgba(201, 162, 39, 0.4)" : "1px solid rgba(124, 58, 237, 0.2)",
              }}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div
                      className="p-3 rounded-xl"
                      style={{
                        background: user.role === "owner" ? "rgba(201, 162, 39, 0.2)" : "rgba(124, 58, 237, 0.2)",
                      }}
                    >
                      {user.role === "owner" ? (
                        <Crown className="h-5 w-5" style={{ color: "#f4d03f" }} />
                      ) : (
                        <UserIcon className="h-5 w-5" style={{ color: "#d8b4fe" }} />
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold" style={{ color: "#f5f3f8" }}>
                          {user.fullName}
                        </h3>
                        {user.role === "owner" && (
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{
                              background: "rgba(201, 162, 39, 0.2)",
                              color: "#f4d03f",
                            }}
                          >
                            Full Access
                          </span>
                        )}
                      </div>
                      <p className="text-sm" style={{ color: "#a89fb5" }}>
                        @{user.username}
                      </p>
                    </div>
                  </div>

                  {user.role !== "owner" && (
                    <>
                      {deleteConfirm === user.id ? (
                        <div className="flex items-center gap-2">
                          <span className="text-sm" style={{ color: "#fca5a5" }}>
                            {isArabic ? "تأكيد الحذف؟" : "Confirm?"}
                          </span>
                          <Button
                            onClick={() => handleDeleteUser(user.id)}
                            size="sm"
                            style={{
                              background: "linear-gradient(135deg, #ef4444, #dc2626)",
                              color: "#fff",
                            }}
                          >
                            {isArabic ? "نعم" : "Yes"}
                          </Button>
                          <Button
                            onClick={() => setDeleteConfirm(null)}
                            size="sm"
                            style={{
                              background: "rgba(124, 58, 237, 0.1)",
                              border: "1px solid rgba(124, 58, 237, 0.3)",
                              color: "#d8b4fe",
                            }}
                          >
                            {isArabic ? "لا" : "No"}
                          </Button>
                        </div>
                      ) : (
                        <Button
                          onClick={() => setDeleteConfirm(user.id)}
                          variant="ghost"
                          size="icon"
                          className="rounded-xl"
                          style={{
                            background: "rgba(239, 68, 68, 0.1)",
                            border: "1px solid rgba(239, 68, 68, 0.3)",
                          }}
                        >
                          <Trash2 className="h-4 w-4" style={{ color: "#fca5a5" }} />
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
