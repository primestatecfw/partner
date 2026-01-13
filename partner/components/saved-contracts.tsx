"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  FileText,
  Trash2,
  Calendar,
  User,
  Hash,
  Clock,
  AlertTriangle,
  Lock,
  Search,
  ArrowRight,
  ArrowLeft,
  CalendarDays,
} from "lucide-react"

// الرمز السري للحذف
const DELETE_SECRET_CODE = "CONTRACT@2024X"

export interface SavedContract {
  id: string
  hash: string
  contractType: string
  contractTitle: string
  signerName: string
  firstPartyName: string
  secondPartyName: string
  createdAt: string
  createdAtFormatted: string
  createdAtHijri: string
  createdAtTime: string
  createdBy: string // من أنشأ العقد
  createdByFullName: string
}

interface SavedContractsProps {
  isArabic: boolean
  onClose: () => void
}

export function saveContractToStorage(contract: SavedContract) {
  if (typeof window === "undefined") return
  const contracts = getContractsFromStorage()
  contracts.unshift(contract)
  localStorage.setItem("saved_contracts", JSON.stringify(contracts))
}

export function getContractsFromStorage(): SavedContract[] {
  if (typeof window === "undefined") return []
  const data = localStorage.getItem("saved_contracts")
  return data ? JSON.parse(data) : []
}

export function deleteContractFromStorage(id: string) {
  if (typeof window === "undefined") return
  const contracts = getContractsFromStorage()
  const filtered = contracts.filter((c) => c.id !== id)
  localStorage.setItem("saved_contracts", JSON.stringify(filtered))
}

export default function SavedContracts({ isArabic, onClose }: SavedContractsProps) {
  const [contracts, setContracts] = useState<SavedContract[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [showDeleteModal, setShowDeleteModal] = useState(false)
  const [selectedContract, setSelectedContract] = useState<SavedContract | null>(null)
  const [deleteCode, setDeleteCode] = useState("")
  const [deleteError, setDeleteError] = useState("")

  useEffect(() => {
    setContracts(getContractsFromStorage())
  }, [])

  const filteredContracts = contracts.filter(
    (c) =>
      c.signerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.hash.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.firstPartyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.secondPartyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.createdByFullName && c.createdByFullName.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const handleDeleteClick = (contract: SavedContract) => {
    setSelectedContract(contract)
    setShowDeleteModal(true)
    setDeleteCode("")
    setDeleteError("")
  }

  const handleConfirmDelete = () => {
    if (deleteCode !== DELETE_SECRET_CODE) {
      setDeleteError(isArabic ? "الرمز السري غير صحيح!" : "Invalid secret code!")
      return
    }

    if (selectedContract) {
      deleteContractFromStorage(selectedContract.id)
      setContracts(getContractsFromStorage())
      setShowDeleteModal(false)
      setSelectedContract(null)
      setDeleteCode("")
    }
  }

  const contractTypeLabels: Record<string, { ar: string; en: string }> = {
    developer: { ar: "عقد مبرمج", en: "Developer Contract" },
    organization: { ar: "عقد مؤسسة", en: "Organization Contract" },
    liability: { ar: "إخلاء مسؤولية", en: "Liability Waiver" },
    management: { ar: "عقد إداري", en: "Management Contract" },
  }

  return (
    <div className="fixed inset-0 z-50" style={{ background: "rgba(10, 6, 18, 0.85)", backdropFilter: "blur(12px)" }}>
      {/* Delete Confirmation Modal */}
      {showDeleteModal && selectedContract && (
        <div
          className="fixed inset-0 z-60 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.7)" }}
        >
          <Card
            className="w-full max-w-md"
            style={{
              background: "rgba(26, 20, 40, 0.98)",
              border: "1px solid rgba(239, 68, 68, 0.4)",
            }}
          >
            <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(239, 68, 68, 0.2)" }}>
              <CardTitle className="text-base flex items-center gap-2" style={{ color: "#fca5a5" }}>
                <Lock className="h-5 w-5" />
                {isArabic ? "حذف العقد - مطلوب رمز سري" : "Delete Contract - Secret Code Required"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div
                className="flex items-center gap-3 p-3 rounded-xl"
                style={{
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                }}
              >
                <AlertTriangle className="h-5 w-5" style={{ color: "#ef4444" }} />
                <p className="text-sm" style={{ color: "#fca5a5" }}>
                  {isArabic
                    ? "هذا الإجراء لا يمكن التراجع عنه. أدخل الرمز السري للتأكيد."
                    : "This action cannot be undone. Enter the secret code to confirm."}
                </p>
              </div>

              <div
                className="p-3 rounded-xl"
                style={{
                  background: "rgba(168, 85, 247, 0.1)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                <p className="text-xs mb-1" style={{ color: "#a89fb5" }}>
                  {isArabic ? "العقد المراد حذفه:" : "Contract to delete:"}
                </p>
                <p className="font-mono text-sm" style={{ color: "#d8b4fe" }}>
                  {selectedContract.hash}
                </p>
                <p className="text-xs mt-1" style={{ color: "#a89fb5" }}>
                  {selectedContract.signerName} - {selectedContract.createdAtFormatted}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#f5f3f8" }}>
                  {isArabic ? "الرمز السري" : "Secret Code"} *
                </label>
                <input
                  type="password"
                  value={deleteCode}
                  onChange={(e) => {
                    setDeleteCode(e.target.value)
                    setDeleteError("")
                  }}
                  placeholder={isArabic ? "أدخل الرمز السري" : "Enter secret code"}
                  className="w-full rounded-xl px-4 py-3 text-sm"
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: deleteError ? "1px solid rgba(239, 68, 68, 0.5)" : "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
                {deleteError && (
                  <p className="text-xs mt-2" style={{ color: "#ef4444" }}>
                    {deleteError}
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <Button
                  onClick={() => setShowDeleteModal(false)}
                  className="flex-1"
                  style={{
                    background: "rgba(168, 85, 247, 0.1)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#d8b4fe",
                  }}
                >
                  {isArabic ? "إلغاء" : "Cancel"}
                </Button>
                <Button
                  onClick={handleConfirmDelete}
                  className="flex-1 gap-2"
                  style={{
                    background: "linear-gradient(135deg, #ef4444, #dc2626)",
                    color: "#fff",
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                  {isArabic ? "حذف نهائي" : "Delete"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <div className="h-full overflow-auto">
        <div className="mx-auto max-w-4xl p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Button
                onClick={onClose}
                variant="outline"
                size="icon"
                className="rounded-full bg-transparent"
                style={{
                  background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                  border: "none",
                  color: "#fff",
                  width: "44px",
                  height: "44px",
                }}
              >
                {isArabic ? <ArrowRight className="h-5 w-5" /> : <ArrowLeft className="h-5 w-5" />}
              </Button>
              <div>
                <h2
                  className="text-2xl font-bold"
                  style={{
                    background: "linear-gradient(135deg, #a855f7, #7c3aed)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {isArabic ? "العقود المحفوظة" : "Saved Contracts"}
                </h2>
                <p className="text-sm mt-1" style={{ color: "#a89fb5" }}>
                  {isArabic ? `إجمالي العقود: ${contracts.length}` : `Total Contracts: ${contracts.length}`}
                </p>
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search
                className="absolute top-1/2 -translate-y-1/2 h-5 w-5"
                style={{ color: "#a89fb5", left: isArabic ? "auto" : "12px", right: isArabic ? "12px" : "auto" }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isArabic ? "ابحث بالاسم أو رقم التحقق أو منشئ العقد..." : "Search by name, hash, or creator..."
                }
                className="w-full rounded-xl py-3 text-sm"
                style={{
                  background: "rgba(26, 20, 40, 0.8)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  color: "#f5f3f8",
                  paddingLeft: isArabic ? "16px" : "44px",
                  paddingRight: isArabic ? "44px" : "16px",
                }}
              />
            </div>
          </div>

          {/* Contracts List */}
          {filteredContracts.length === 0 ? (
            <div
              className="text-center py-16 rounded-2xl"
              style={{
                background: "rgba(26, 20, 40, 0.6)",
                border: "1px solid rgba(168, 85, 247, 0.2)",
              }}
            >
              <FileText className="h-16 w-16 mx-auto mb-4" style={{ color: "#4b5563" }} />
              <p style={{ color: "#a89fb5" }}>
                {searchQuery
                  ? isArabic
                    ? "لا توجد نتائج للبحث"
                    : "No search results"
                  : isArabic
                    ? "لا توجد عقود محفوظة"
                    : "No saved contracts"}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredContracts.map((contract) => (
                <Card
                  key={contract.id}
                  style={{
                    background: "rgba(26, 20, 40, 0.8)",
                    border: "1px solid rgba(168, 85, 247, 0.2)",
                  }}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1 space-y-3">
                        {/* Hash & Type */}
                        <div className="flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-2">
                            <Hash className="h-4 w-4" style={{ color: "#a855f7" }} />
                            <span className="font-mono text-sm font-bold" style={{ color: "#d8b4fe" }}>
                              {contract.hash}
                            </span>
                          </div>
                          <span
                            className="text-xs px-2 py-1 rounded-full"
                            style={{
                              background: "rgba(168, 85, 247, 0.2)",
                              color: "#d8b4fe",
                            }}
                          >
                            {isArabic
                              ? contractTypeLabels[contract.contractType]?.ar || contract.contractType
                              : contractTypeLabels[contract.contractType]?.en || contract.contractType}
                          </span>
                        </div>

                        {/* Parties */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" style={{ color: "#22c55e" }} />
                            <div>
                              <p className="text-xs" style={{ color: "#a89fb5" }}>
                                {isArabic ? "الموقّع" : "Signer"}
                              </p>
                              <p style={{ color: "#f5f3f8" }}>{contract.signerName || "-"}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <User className="h-4 w-4" style={{ color: "#3b82f6" }} />
                            <div>
                              <p className="text-xs" style={{ color: "#a89fb5" }}>
                                {isArabic ? "الطرف الأول" : "First Party"}
                              </p>
                              <p style={{ color: "#f5f3f8" }}>{contract.firstPartyName || "-"}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm flex-wrap">
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" style={{ color: "#eab308" }} />
                            <span style={{ color: "#f5f3f8" }}>{contract.createdAtFormatted}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CalendarDays className="h-4 w-4" style={{ color: "#22c55e" }} />
                            <span style={{ color: "#86efac" }}>{contract.createdAtHijri || "-"}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4" style={{ color: "#a89fb5" }} />
                            <span style={{ color: "#a89fb5" }}>{contract.createdAtTime}</span>
                          </div>
                        </div>

                        {/* منشئ العقد */}
                        {contract.createdByFullName && (
                          <div
                            className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg w-fit"
                            style={{
                              background: "rgba(124, 58, 237, 0.1)",
                              border: "1px solid rgba(124, 58, 237, 0.2)",
                            }}
                          >
                            <User className="h-3 w-3" style={{ color: "#a855f7" }} />
                            <span style={{ color: "#a89fb5" }}>{isArabic ? "أنشأه:" : "Created by:"}</span>
                            <span style={{ color: "#d8b4fe" }}>{contract.createdByFullName}</span>
                          </div>
                        )}
                      </div>

                      {/* Delete Button */}
                      <Button
                        onClick={() => handleDeleteClick(contract)}
                        variant="outline"
                        size="sm"
                        className="gap-2"
                        style={{
                          background: "rgba(239, 68, 68, 0.1)",
                          border: "1px solid rgba(239, 68, 68, 0.3)",
                          color: "#fca5a5",
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                        {isArabic ? "حذف" : "Delete"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
