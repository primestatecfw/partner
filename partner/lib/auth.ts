// نظام المصادقة والمستخدمين

export interface User {
  id: string
  username: string
  password: string
  role: "owner" | "user" // owner = Full Access, user = يقدر يسوي عقود بس
  fullName: string
  createdAt: string
}

// المستخدم الإداري الرئيسي - Full Access (الوحيد اللي يقدر يضيف حسابات)
const OWNER_USER: User = {
  id: "owner-001",
  username: "PrimeAdmin",
  password: "Prime@2024CFW",
  role: "owner",
  fullName: "مالك النظام",
  createdAt: new Date().toISOString(),
}

// حفظ المستخدمين في localStorage
export function getUsers(): User[] {
  if (typeof window === "undefined") return [OWNER_USER]
  const data = localStorage.getItem("psc_users")
  const users = data ? JSON.parse(data) : []
  // تأكد من وجود المستخدم الإداري دائماً
  const hasOwner = users.some((u: User) => u.id === OWNER_USER.id)
  if (!hasOwner) {
    users.unshift(OWNER_USER)
    localStorage.setItem("psc_users", JSON.stringify(users))
  }
  return users
}

export function saveUser(user: User): boolean {
  if (typeof window === "undefined") return false
  const users = getUsers()
  const exists = users.some((u) => u.username.toLowerCase() === user.username.toLowerCase())
  if (exists) return false
  user.role = "user"
  users.push(user)
  localStorage.setItem("psc_users", JSON.stringify(users))
  return true
}

export function deleteUser(userId: string): boolean {
  if (typeof window === "undefined") return false
  // لا يمكن حذف المستخدم الإداري الرئيسي
  if (userId === OWNER_USER.id) return false
  const users = getUsers().filter((u) => u.id !== userId)
  localStorage.setItem("psc_users", JSON.stringify(users))
  return true
}

export function updateUser(userId: string, updates: Partial<User>): boolean {
  if (typeof window === "undefined") return false
  const users = getUsers()
  const index = users.findIndex((u) => u.id === userId)
  if (index === -1) return false
  // لا يمكن تغيير المستخدم الإداري الرئيسي
  if (userId === OWNER_USER.id) {
    return false
  }
  users[index] = { ...users[index], ...updates }
  localStorage.setItem("psc_users", JSON.stringify(users))
  return true
}

export function authenticateUser(username: string, password: string): User | null {
  const users = getUsers()
  return users.find((u) => u.username === username && u.password === password) || null
}

// Session management
export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const data = localStorage.getItem("psc_current_user")
  return data ? JSON.parse(data) : null
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem("psc_current_user", JSON.stringify(user))
  } else {
    localStorage.removeItem("psc_current_user")
  }
}

export function isOwner(): boolean {
  const user = getCurrentUser()
  return user?.role === "owner"
}

// تحويل التاريخ للهجري
export function toHijriDate(date: Date): string {
  try {
    return date.toLocaleDateString("ar-SA-u-ca-islamic", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  } catch {
    return date.toLocaleDateString("ar-SA")
  }
}

export function toGregorianDate(date: Date, isArabic: boolean): string {
  return date.toLocaleDateString(isArabic ? "ar-SA" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}
