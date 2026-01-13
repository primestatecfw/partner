"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ImageUploader from "./image-uploader"
import ContractPreview from "./contract-preview"
import AdvancedTextEditor from "./advanced-text-editor"
import ContractDataForm from "./contract-data-form"
import { saveContractToStorage, type SavedContract } from "./saved-contracts"
import { toHijriDate, toGregorianDate, type User } from "@/lib/auth"
import {
  Eye,
  ArrowRight,
  Printer,
  FileText,
  ImageIcon,
  CheckCircle2,
  AlertTriangle,
  Mail,
  Hash,
  Copy,
  Check,
  FolderOpen,
  Save,
} from "lucide-react"
import SavedContracts from "./saved-contracts" // Declare the SavedContracts variable

async function generateContractHash(data: object): Promise<string> {
  const jsonString = JSON.stringify(data) + Date.now().toString()
  const encoder = new TextEncoder()
  const dataBuffer = encoder.encode(jsonString)
  const hashBuffer = await crypto.subtle.digest("SHA-256", dataBuffer)
  const hashArray = Array.from(new Uint8Array(hashBuffer))
  const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("")
  return hashHex.substring(0, 16).toUpperCase()
}

interface TextSegment {
  id: string
  text: string
  fontFamily: string
  fontSize: number
  color: string
  isBold: boolean
}

interface ContractData {
  firstPartyName: string
  firstPartyId: string
  firstPartyAddress: string
  firstPartyPhone: string
  firstPartyEmail: string
  firstPartyCommercialReg: string
  secondPartyName: string
  secondPartyId: string
  secondPartyAddress: string
  secondPartyPhone: string
  secondPartyEmail: string
  secondPartyCommercialReg: string
  secondPartyImage: string | null
  contractNumber: string
  contractStartDate: string
  contractEndDate: string
  jurisdiction: string
  arbitrationClause: boolean
  confidentialityClause: boolean
  terminationNoticeDays: string
  penaltyClause: string
  forceManjeureClause: boolean
  witness1Name: string
  witness1Id: string
  witness2Name: string
  witness2Id: string
}

interface ContractEditorProps {
  config: {
    title: string
    titleEn?: string
    description: string
    descriptionEn?: string
  }
  contractType: string
  language: "ar" | "en"
  onBack?: () => void
  currentUser?: User | null
}

const initialContractData: ContractData = {
  firstPartyName: "",
  firstPartyId: "",
  firstPartyAddress: "",
  firstPartyPhone: "",
  firstPartyEmail: "",
  firstPartyCommercialReg: "",
  secondPartyName: "",
  secondPartyId: "",
  secondPartyAddress: "",
  secondPartyPhone: "",
  secondPartyEmail: "",
  secondPartyCommercialReg: "",
  secondPartyImage: null,
  contractNumber: "",
  contractStartDate: "",
  contractEndDate: "",
  jurisdiction: "",
  arbitrationClause: false,
  confidentialityClause: false,
  terminationNoticeDays: "",
  penaltyClause: "",
  forceManjeureClause: false,
  witness1Name: "",
  witness1Id: "",
  witness2Name: "",
  witness2Id: "",
}

export default function ContractEditor({ config, contractType, language, onBack, currentUser }: ContractEditorProps) {
  const isArabic = language === "ar"
  const [logoImage, setLogoImage] = useState<string | null>(null)
  const [stampImage, setStampImage] = useState<string | null>(null)
  const [identityImage, setIdentityImage] = useState<string | null>(null)
  const [signerName, setSignerName] = useState("")
  const [signerDate, setSignerDate] = useState(new Date().toISOString().split("T")[0])
  const [showPreview, setShowPreview] = useState(false)
  const [isDownloading, setIsDownloading] = useState(false)
  const [downloadFormat, setDownloadFormat] = useState<"png" | "pdf">("pdf")
  const [textSegments, setTextSegments] = useState<TextSegment[]>([])
  const [contractData, setContractData] = useState<ContractData>(initialContractData)
  const previewRef = useRef<HTMLDivElement>(null)

  const [contractHash, setContractHash] = useState<string>("")
  const [hashCopied, setHashCopied] = useState(false)

  const [alerts, setAlerts] = useState<{ message: string; type: "warning" | "error" | "success" }[]>([])

  const [showEmailModal, setShowEmailModal] = useState(false)
  const [recipientEmail, setRecipientEmail] = useState("")
  const [emailSubject, setEmailSubject] = useState("")
  const [emailMessage, setEmailMessage] = useState("")
  const [isSendingEmail, setIsSendingEmail] = useState(false)
  const [emailSent, setEmailSent] = useState(false)

  const [showSavedContracts, setShowSavedContracts] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  useEffect(() => {
    const generateHash = async () => {
      const hashData = {
        contractData,
        textSegments,
        signerName,
        signerDate,
        contractType,
      }
      const hash = await generateContractHash(hashData)
      setContractHash(hash)
    }
    generateHash()
  }, [contractData, textSegments, signerName, signerDate, contractType])

  useEffect(() => {
    const newAlerts: { message: string; type: "warning" | "error" | "success" }[] = []

    if (!signerName) {
      newAlerts.push({
        message: isArabic ? "الاسم الكامل للموقّع مطلوب" : "Signer full name is required",
        type: "warning",
      })
    }
    if (textSegments.length === 0) {
      newAlerts.push({
        message: isArabic ? "يجب إضافة نص للعقد" : "Contract text is required",
        type: "warning",
      })
    }

    if (newAlerts.length === 0 && signerName && textSegments.length > 0) {
      newAlerts.push({
        message: isArabic ? "العقد جاهز للتحميل!" : "Contract is ready to download!",
        type: "success",
      })
    }

    setAlerts(newAlerts)
  }, [signerName, textSegments, isArabic])

  const copyHashToClipboard = async () => {
    await navigator.clipboard.writeText(contractHash)
    setHashCopied(true)
    setTimeout(() => setHashCopied(false), 2000)
  }

  const requiredDone = textSegments.length > 0 && !!signerName

  const handleSendEmail = async () => {
    if (!recipientEmail || !previewRef.current) return

    setIsSendingEmail(true)
    try {
      const subject = encodeURIComponent(
        emailSubject ||
          (isArabic
            ? `عقد ${config.title} - رقم التحقق: ${contractHash}`
            : `${config.titleEn || config.title} Contract - Hash: ${contractHash}`),
      )
      const body = encodeURIComponent(
        (emailMessage || (isArabic ? "مرفق لكم العقد القانوني" : "Please find attached the legal contract")) +
          `\n\n${isArabic ? "رقم التحقق من العقد" : "Contract Verification Hash"}: ${contractHash}` +
          `\n${isArabic ? "تاريخ الإنشاء" : "Creation Date"}: ${new Date().toLocaleDateString(isArabic ? "ar-SA" : "en-US")}` +
          `\n\n${isArabic ? "ملاحظة: يرجى تحميل العقد من الرابط أو الصورة المرفقة" : "Note: Please download the contract from the attached image"}`,
      )

      window.open(`mailto:${recipientEmail}?subject=${subject}&body=${body}`, "_blank")

      setEmailSent(true)
      setTimeout(() => {
        setEmailSent(false)
        setShowEmailModal(false)
        setRecipientEmail("")
        setEmailSubject("")
        setEmailMessage("")
      }, 2000)
    } catch (error) {
      console.error("Error sending email:", error)
      alert(isArabic ? "حدث خطأ أثناء إرسال البريد" : "Error sending email")
    } finally {
      setIsSendingEmail(false)
    }
  }

  const handleDownloadPDF = async () => {
    if (!previewRef.current) return
    setIsDownloading(true)
    try {
      const { jsPDF } = await import("jspdf")
      const html2canvas = (await import("html2canvas")).default

      await document.fonts.ready

      const canvas = await html2canvas(previewRef.current, {
        backgroundColor: "#faf5ff",
        scale: 2,
        useCORS: true,
        logging: false,
        allowTaint: true,
      })

      const imgData = canvas.toDataURL("image/png", 0.95)
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      })

      const imgWidth = 190
      const pageHeight = 277
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      let heightLeft = imgHeight
      let position = 10

      pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight, undefined, "FAST")
      heightLeft -= pageHeight

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight + 10
        pdf.addPage()
        pdf.addImage(imgData, "PNG", 10, position, imgWidth, imgHeight, undefined, "FAST")
        heightLeft -= pageHeight
      }

      const filename = isArabic
        ? `عقد-${contractType}-${contractHash}.pdf`
        : `contract-${contractType}-${contractHash}.pdf`
      pdf.save(filename)
    } catch (error) {
      console.error("Error downloading PDF:", error)
      alert(isArabic ? "حدث خطأ أثناء تحميل الملف" : "Error downloading file")
    } finally {
      setIsDownloading(false)
    }
  }

  const handleDownloadPNG = async () => {
    if (!previewRef.current) return
    setIsDownloading(true)
    try {
      const html2canvas = (await import("html2canvas")).default

      await document.fonts.ready

      const element = previewRef.current

      const canvas = await html2canvas(element, {
        backgroundColor: "#faf5ff",
        scale: 2,
        useCORS: true,
        allowTaint: true,
        logging: false,
        width: 700,
        height: 990,
        windowWidth: 700,
        windowHeight: 990,
      })

      const link = document.createElement("a")
      link.download = isArabic
        ? `عقد-${contractType}-${contractHash}.png`
        : `contract-${contractType}-${contractHash}.png`
      link.href = canvas.toDataURL("image/png", 1.0)
      link.click()
    } catch (error) {
      console.error("Error downloading PNG:", error)
      alert(isArabic ? "حدث خطأ أثناء تحميل الملف" : "Error downloading file")
    } finally {
      setIsDownloading(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleSaveContract = () => {
    if (!contractHash) return

    setIsSaving(true)

    const now = new Date()
    const savedContract: SavedContract = {
      id: `${contractHash}-${Date.now()}`,
      hash: contractHash,
      contractType: contractType,
      contractTitle: config.title,
      signerName: signerName,
      firstPartyName: contractData.firstPartyName,
      secondPartyName: contractData.secondPartyName,
      createdAt: now.toISOString(),
      createdAtFormatted: toGregorianDate(now, isArabic),
      createdAtHijri: toHijriDate(now),
      createdAtTime: now.toLocaleTimeString(isArabic ? "ar-SA" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      createdBy: currentUser?.username || "unknown",
      createdByFullName: currentUser?.fullName || "غير معروف",
    }

    saveContractToStorage(savedContract)

    setTimeout(() => {
      setIsSaving(false)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 2000)
    }, 500)
  }

  const completionItems = [
    { done: textSegments.length > 0, label: isArabic ? "النصوص" : "Text", count: textSegments.length },
    { done: !!signerName, label: isArabic ? "بيانات الموقّع" : "Signer Info" },
    { done: !!logoImage, label: isArabic ? "الشعار" : "Logo" },
    { done: !!stampImage, label: isArabic ? "الختم" : "Stamp" },
  ]

  const completedCount = completionItems.filter((i) => i.done).length

  return (
    <div dir={isArabic ? "rtl" : "ltr"}>
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print-container, .print-container * {
            visibility: visible !important;
          }
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>

      {showSavedContracts && <SavedContracts isArabic={isArabic} onClose={() => setShowSavedContracts(false)} />}

      {showEmailModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: "rgba(0, 0, 0, 0.7)", backdropFilter: "blur(5px)" }}
          onClick={() => setShowEmailModal(false)}
        >
          <Card
            className="w-full max-w-md"
            style={{
              background: "rgba(26, 20, 40, 0.95)",
              border: "1px solid rgba(168, 85, 247, 0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
              <CardTitle className="text-base flex items-center gap-2" style={{ color: "#d8b4fe" }}>
                <Mail className="h-5 w-5" />
                {isArabic ? "إرسال العقد بالبريد الإلكتروني" : "Send Contract via Email"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#f5f3f8" }}>
                  {isArabic ? "البريد الإلكتروني للمستلم *" : "Recipient Email *"}
                </label>
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => setRecipientEmail(e.target.value)}
                  placeholder={isArabic ? "example@email.com" : "example@email.com"}
                  className="w-full rounded-xl px-4 py-3 text-sm"
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#f5f3f8" }}>
                  {isArabic ? "موضوع الرسالة (اختياري)" : "Subject (Optional)"}
                </label>
                <input
                  type="text"
                  value={emailSubject}
                  onChange={(e) => setEmailSubject(e.target.value)}
                  placeholder={isArabic ? "موضوع البريد الإلكتروني" : "Email subject"}
                  className="w-full rounded-xl px-4 py-3 text-sm"
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5" style={{ color: "#f5f3f8" }}>
                  {isArabic ? "رسالة إضافية (اختياري)" : "Additional Message (Optional)"}
                </label>
                <textarea
                  value={emailMessage}
                  onChange={(e) => setEmailMessage(e.target.value)}
                  placeholder={isArabic ? "أضف رسالة مع العقد..." : "Add a message with the contract..."}
                  rows={3}
                  className="w-full rounded-xl px-4 py-3 text-sm resize-none"
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  onClick={() => setShowEmailModal(false)}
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
                  onClick={handleSendEmail}
                  disabled={!recipientEmail || isSendingEmail || !requiredDone}
                  className="flex-1 gap-2"
                  style={{
                    background:
                      recipientEmail && requiredDone
                        ? "linear-gradient(135deg, #a855f7, #7c3aed)"
                        : "rgba(100, 100, 100, 0.3)",
                    color: recipientEmail && requiredDone ? "#fff" : "#666",
                  }}
                >
                  {emailSent ? (
                    <>
                      <Check className="h-4 w-4" />
                      {isArabic ? "تم!" : "Sent!"}
                    </>
                  ) : isSendingEmail ? (
                    isArabic ? (
                      "جاري الإرسال..."
                    ) : (
                      "Sending..."
                    )
                  ) : (
                    <>
                      <Mail className="h-4 w-4" />
                      {isArabic ? "إرسال" : "Send"}
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      <div className="min-h-screen p-4 md:p-6" style={{ background: "#0f0a1a" }}>
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              {onBack && (
                <Button
                  onClick={onBack}
                  variant="ghost"
                  size="icon"
                  className="rounded-full"
                  style={{
                    background: "rgba(168, 85, 247, 0.1)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                  }}
                >
                  <ArrowRight className="h-5 w-5" style={{ color: "#d8b4fe" }} />
                </Button>
              )}
              <div>
                <h1 className="text-xl md:text-2xl font-bold" style={{ color: "#f5f3f8" }}>
                  {isArabic ? config.title : config.titleEn || config.title}
                </h1>
                <p className="text-sm" style={{ color: "#a89fb5" }}>
                  {isArabic ? config.description : config.descriptionEn || config.description}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                onClick={() => setShowSavedContracts(!showSavedContracts)}
                className="gap-2 rounded-xl py-6"
                style={{
                  background: showSavedContracts
                    ? "linear-gradient(135deg, #059669, #047857)"
                    : "rgba(16, 185, 129, 0.1)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  color: showSavedContracts ? "#fff" : "#10b981",
                  boxShadow: showSavedContracts ? "0 0 15px rgba(16, 185, 129, 0.3)" : "none",
                }}
              >
                <FolderOpen className="h-4 w-4" />
                {isArabic ? "العقود المحفوظة" : "Saved Contracts"}
              </Button>
            </div>
          </div>

          {/* Contract Hash Display */}
          {contractHash && (
            <div
              className="mb-6 p-4 rounded-xl flex items-center justify-between"
              style={{
                background: "rgba(168, 85, 247, 0.1)",
                border: "1px solid rgba(168, 85, 247, 0.3)",
              }}
            >
              <div className="flex items-center gap-3">
                <Hash className="h-5 w-5" style={{ color: "#a855f7" }} />
                <div>
                  <p className="text-xs" style={{ color: "#a89fb5" }}>
                    {isArabic ? "رقم التحقق من العقد" : "Contract Verification Hash"}
                  </p>
                  <p className="font-mono font-bold text-lg" style={{ color: "#d8b4fe" }}>
                    {contractHash}
                  </p>
                </div>
              </div>
              <Button
                onClick={copyHashToClipboard}
                variant="ghost"
                size="sm"
                className="gap-2"
                style={{
                  background: hashCopied ? "rgba(16, 185, 129, 0.2)" : "rgba(168, 85, 247, 0.2)",
                  color: hashCopied ? "#10b981" : "#d8b4fe",
                }}
              >
                {hashCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {hashCopied ? (isArabic ? "تم النسخ" : "Copied") : isArabic ? "نسخ" : "Copy"}
              </Button>
            </div>
          )}

          {/* Alerts Section */}
          {alerts.length > 0 && (
            <div className="mb-6 space-y-2">
              {alerts.map((alert, index) => (
                <div
                  key={index}
                  className="p-3 rounded-xl flex items-center gap-3"
                  style={{
                    background:
                      alert.type === "success"
                        ? "rgba(16, 185, 129, 0.1)"
                        : alert.type === "error"
                          ? "rgba(239, 68, 68, 0.1)"
                          : "rgba(245, 158, 11, 0.1)",
                    border: `1px solid ${
                      alert.type === "success"
                        ? "rgba(16, 185, 129, 0.3)"
                        : alert.type === "error"
                          ? "rgba(239, 68, 68, 0.3)"
                          : "rgba(245, 158, 11, 0.3)"
                    }`,
                  }}
                >
                  {alert.type === "success" ? (
                    <CheckCircle2 className="h-5 w-5" style={{ color: "#10b981" }} />
                  ) : (
                    <AlertTriangle
                      className="h-5 w-5"
                      style={{ color: alert.type === "error" ? "#ef4444" : "#f59e0b" }}
                    />
                  )}
                  <span
                    style={{
                      color: alert.type === "success" ? "#10b981" : alert.type === "error" ? "#ef4444" : "#f59e0b",
                    }}
                  >
                    {alert.message}
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Completion Progress */}
          <div
            className="mb-6 p-4 rounded-xl"
            style={{
              background: "rgba(26, 20, 40, 0.5)",
              border: "1px solid rgba(168, 85, 247, 0.2)",
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm" style={{ color: "#a89fb5" }}>
                {isArabic ? "تقدم إنشاء العقد" : "Contract Progress"}
              </span>
              <span className="text-sm font-bold" style={{ color: "#d8b4fe" }}>
                {completedCount}/{completionItems.length}
              </span>
            </div>
            <div className="flex gap-2">
              {completionItems.map((item, i) => (
                <div
                  key={i}
                  className="flex-1 h-2 rounded-full"
                  style={{
                    background: item.done ? "#a855f7" : "rgba(168, 85, 247, 0.2)",
                  }}
                />
              ))}
            </div>
            <div className="flex gap-4 mt-3 flex-wrap">
              {completionItems.map((item, i) => (
                <div key={i} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full" style={{ background: item.done ? "#10b981" : "#6b7280" }} />
                  <span className="text-xs" style={{ color: item.done ? "#10b981" : "#6b7280" }}>
                    {item.label}
                    {item.count !== undefined && ` (${item.count})`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column - Editor */}
            <div className="space-y-6">
              {/* Contract Data Form */}
              <ContractDataForm
                contractData={contractData}
                onContractDataChange={setContractData}
                isArabic={isArabic}
              />

              {/* Text Editor */}
              <Card
                style={{
                  background: "rgba(26, 20, 40, 0.7)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
                  <CardTitle className="text-base flex items-center gap-2" style={{ color: "#d8b4fe" }}>
                    <FileText className="h-5 w-5" />
                    {isArabic ? "نص العقد" : "Contract Text"}
                    {textSegments.length === 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-500">
                        {isArabic ? "مطلوب" : "Required"}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-4">
                  <AdvancedTextEditor textSegments={textSegments} onTextChange={setTextSegments} isArabic={isArabic} />
                </CardContent>
              </Card>

              {/* Signer Info - without signature */}
              <Card
                style={{
                  background: "rgba(26, 20, 40, 0.7)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
                  <CardTitle className="text-base" style={{ color: "#d8b4fe" }}>
                    {isArabic ? "بيانات الموقّع" : "Signer Information"}
                    {!signerName && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-500 mr-2">
                        {isArabic ? "مطلوب" : "Required"}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "#f5f3f8" }}>
                        {isArabic ? "الاسم الكامل *" : "Full Name *"}
                      </label>
                      <input
                        type="text"
                        value={signerName}
                        onChange={(e) => setSignerName(e.target.value)}
                        className="w-full rounded-xl px-4 py-3"
                        placeholder={isArabic ? "أدخل الاسم الكامل" : "Enter full name"}
                        style={{
                          background: "rgba(45, 31, 61, 0.5)",
                          border: signerName
                            ? "1px solid rgba(16, 185, 129, 0.5)"
                            : "1px solid rgba(245, 158, 11, 0.5)",
                          color: "#f5f3f8",
                        }}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "#f5f3f8" }}>
                        {isArabic ? "التاريخ" : "Date"}
                      </label>
                      <input
                        type="date"
                        value={signerDate}
                        onChange={(e) => setSignerDate(e.target.value)}
                        className="w-full rounded-xl px-4 py-3"
                        style={{
                          background: "rgba(45, 31, 61, 0.5)",
                          border: "1px solid rgba(168, 85, 247, 0.3)",
                          color: "#f5f3f8",
                        }}
                      />
                    </div>
                  </div>

                  <div
                    className="p-3 rounded-xl text-center"
                    style={{
                      background: "rgba(16, 185, 129, 0.1)",
                      border: "1px solid rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    <p className="text-sm" style={{ color: "#10b981" }}>
                      {isArabic
                        ? "هذا عقد إلكتروني - لا يحتاج إلى توقيع يدوي"
                        : "This is an electronic contract - no manual signature required"}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Images Section */}
              <Card
                style={{
                  background: "rgba(26, 20, 40, 0.7)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
                  <CardTitle className="text-base flex items-center gap-2" style={{ color: "#d8b4fe" }}>
                    <ImageIcon className="h-5 w-5" />
                    {isArabic ? "الصور والمرفقات" : "Images & Attachments"}
                    <span className="text-xs" style={{ color: "#a89fb5" }}>
                      ({isArabic ? "اختياري" : "Optional"})
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "#f5f3f8" }}>
                        {isArabic ? "شعار الشركة" : "Company Logo"}
                      </label>
                      <ImageUploader onImageChange={setLogoImage} image={logoImage} isArabic={isArabic} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "#f5f3f8" }}>
                        {isArabic ? "الختم الرسمي" : "Official Stamp"}
                      </label>
                      <ImageUploader onImageChange={setStampImage} image={stampImage} isArabic={isArabic} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2" style={{ color: "#f5f3f8" }}>
                        {isArabic ? "صورة الهوية" : "ID Image"}
                      </label>
                      <ImageUploader onImageChange={setIdentityImage} image={identityImage} isArabic={isArabic} />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Preview & Actions */}
            <div className="space-y-6">
              {/* Action Buttons */}
              <Card
                style={{
                  background: "rgba(26, 20, 40, 0.7)",
                  border: "1px solid rgba(168, 85, 247, 0.2)",
                }}
              >
                <CardContent className="p-4">
                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      onClick={() => setShowPreview(!showPreview)}
                      className="gap-2 py-6"
                      style={{
                        background: showPreview
                          ? "linear-gradient(135deg, #a855f7, #7c3aed)"
                          : "rgba(168, 85, 247, 0.1)",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        color: showPreview ? "#fff" : "#d8b4fe",
                      }}
                    >
                      <Eye className="h-5 w-5" />
                      {showPreview
                        ? isArabic
                          ? "إخفاء المعاينة"
                          : "Hide Preview"
                        : isArabic
                          ? "معاينة العقد"
                          : "Preview Contract"}
                    </Button>
                    <Button
                      onClick={handleSaveContract}
                      disabled={!requiredDone || isSaving}
                      className="gap-2 py-6"
                      style={{
                        background: saveSuccess
                          ? "linear-gradient(135deg, #10b981, #059669)"
                          : requiredDone
                            ? "rgba(16, 185, 129, 0.1)"
                            : "rgba(100, 100, 100, 0.1)",
                        border: `1px solid ${saveSuccess ? "#10b981" : requiredDone ? "rgba(16, 185, 129, 0.3)" : "rgba(100, 100, 100, 0.3)"}`,
                        color: saveSuccess ? "#fff" : requiredDone ? "#10b981" : "#666",
                      }}
                    >
                      {saveSuccess ? (
                        <>
                          <Check className="h-5 w-5" />
                          {isArabic ? "تم الحفظ!" : "Saved!"}
                        </>
                      ) : isSaving ? (
                        isArabic ? (
                          "جاري الحفظ..."
                        ) : (
                          "Saving..."
                        )
                      ) : (
                        <>
                          <Save className="h-5 w-5" />
                          {isArabic ? "حفظ العقد" : "Save Contract"}
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <Button
                      onClick={handleDownloadPDF}
                      disabled={!requiredDone || isDownloading}
                      className="gap-2 py-6"
                      style={{
                        background: requiredDone
                          ? "linear-gradient(135deg, #a855f7, #7c3aed)"
                          : "rgba(100, 100, 100, 0.3)",
                        color: requiredDone ? "#fff" : "#666",
                      }}
                    >
                      <FileText className="h-5 w-5" />
                      {isDownloading && downloadFormat === "pdf"
                        ? isArabic
                          ? "جاري التحميل..."
                          : "Downloading..."
                        : isArabic
                          ? "تحميل PDF"
                          : "Download PDF"}
                    </Button>
                    <Button
                      onClick={handleDownloadPNG}
                      disabled={!requiredDone || isDownloading}
                      className="gap-2 py-6"
                      style={{
                        background: requiredDone ? "rgba(168, 85, 247, 0.2)" : "rgba(100, 100, 100, 0.3)",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        color: requiredDone ? "#d8b4fe" : "#666",
                      }}
                    >
                      <ImageIcon className="h-5 w-5" />
                      {isDownloading && downloadFormat === "png"
                        ? isArabic
                          ? "جاري التحميل..."
                          : "Downloading..."
                        : isArabic
                          ? "تحميل PNG"
                          : "Download PNG"}
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mt-3">
                    <Button
                      onClick={handlePrint}
                      disabled={!requiredDone}
                      className="gap-2 py-6"
                      style={{
                        background: requiredDone ? "rgba(168, 85, 247, 0.1)" : "rgba(100, 100, 100, 0.3)",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        color: requiredDone ? "#d8b4fe" : "#666",
                      }}
                    >
                      <Printer className="h-5 w-5" />
                      {isArabic ? "طباعة" : "Print"}
                    </Button>
                    <Button
                      onClick={() => setShowEmailModal(true)}
                      disabled={!requiredDone}
                      className="gap-2 py-6"
                      style={{
                        background: requiredDone ? "rgba(168, 85, 247, 0.1)" : "rgba(100, 100, 100, 0.3)",
                        border: "1px solid rgba(168, 85, 247, 0.3)",
                        color: requiredDone ? "#d8b4fe" : "#666",
                      }}
                    >
                      <Mail className="h-5 w-5" />
                      {isArabic ? "إرسال بالبريد" : "Send Email"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Preview */}
              {showPreview && (
                <Card
                  style={{
                    background: "rgba(26, 20, 40, 0.7)",
                    border: "1px solid rgba(168, 85, 247, 0.2)",
                  }}
                >
                  <CardHeader className="py-4" style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
                    <CardTitle className="text-base" style={{ color: "#d8b4fe" }}>
                      {isArabic ? "معاينة العقد" : "Contract Preview"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-4 overflow-x-auto">
                    <div className="flex justify-center">
                      <ContractPreview
                        ref={previewRef}
                        title={isArabic ? config.title : config.titleEn || config.title}
                        textSegments={textSegments}
                        signatureData={null}
                        logoImage={logoImage}
                        stampImage={stampImage}
                        identityImage={identityImage}
                        signerName={signerName}
                        signerDate={signerDate}
                        isArabic={isArabic}
                        contractData={contractData}
                        contractHash={contractHash}
                        contractType={contractType}
                      />
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
