"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, Building, Scale } from "lucide-react"
import ImageUploader from "./image-uploader"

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
}

interface ContractDataFormProps {
  contractData: ContractData
  onChange?: (data: ContractData) => void
  onContractDataChange?: (data: ContractData) => void
  isArabic: boolean
}

export default function ContractDataForm({
  contractData,
  onChange,
  onContractDataChange,
  isArabic,
}: ContractDataFormProps) {
  const handleChange = onChange || onContractDataChange || (() => {})

  const data = contractData || {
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
  }

  const updateField = (field: keyof ContractData, value: string | boolean | null) => {
    handleChange({ ...data, [field]: value })
  }

  const inputClass = "w-full rounded-lg px-3 py-2 text-sm transition-all"
  const labelClass = "block text-sm font-medium mb-1.5"

  return (
    <Card
      style={{
        background: "rgba(26, 20, 40, 0.6)",
        border: "1px solid rgba(168, 85, 247, 0.2)",
        backdropFilter: "blur(10px)",
      }}
    >
      <CardHeader style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.15)" }} className="py-4">
        <CardTitle className="text-base flex items-center gap-2" style={{ color: "#d8b4fe" }}>
          <Building className="h-5 w-5" />
          {isArabic ? "بيانات العقد" : "Contract Data"}
        </CardTitle>
        <p className="text-xs mt-1" style={{ color: "#a89fb5" }}>
          {isArabic ? "جميع الحقول اختيارية" : "All fields are optional"}
        </p>
      </CardHeader>
      <CardContent className="pt-4">
        <Tabs defaultValue="parties" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-4" style={{ background: "rgba(168, 85, 247, 0.1)" }}>
            <TabsTrigger value="parties" className="gap-1 text-xs data-[state=active]:bg-purple-600">
              <User className="h-3 w-3" />
              {isArabic ? "الأطراف" : "Parties"}
            </TabsTrigger>
            <TabsTrigger value="contract" className="gap-1 text-xs data-[state=active]:bg-purple-600">
              <Building className="h-3 w-3" />
              {isArabic ? "العقد" : "Contract"}
            </TabsTrigger>
            <TabsTrigger value="legal" className="gap-1 text-xs data-[state=active]:bg-purple-600">
              <Scale className="h-3 w-3" />
              {isArabic ? "قانوني" : "Legal"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="parties" className="space-y-4">
            {/* First Party */}
            <div
              className="p-4 rounded-lg"
              style={{ background: "rgba(45, 31, 61, 0.05)", border: "1px solid rgba(168, 85, 247, 0.2)" }}
            >
              <h3 className="text-sm font-bold mb-3" style={{ color: "#a855f7" }}>
                {isArabic ? "الطرف الأول" : "First Party"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "الاسم الكامل" : "Full Name"}
                  </label>
                  <input
                    type="text"
                    value={data.firstPartyName}
                    onChange={(e) => updateField("firstPartyName", e.target.value)}
                    placeholder={isArabic ? "اسم الطرف الأول" : "First party name"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "رقم الهوية" : "ID Number"}
                  </label>
                  <input
                    type="text"
                    value={data.firstPartyId}
                    onChange={(e) => updateField("firstPartyId", e.target.value)}
                    placeholder={isArabic ? "رقم الهوية" : "ID number"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "السجل التجاري" : "Commercial Reg."}
                  </label>
                  <input
                    type="text"
                    value={data.firstPartyCommercialReg}
                    onChange={(e) => updateField("firstPartyCommercialReg", e.target.value)}
                    placeholder={isArabic ? "رقم السجل التجاري" : "Commercial registration number"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "رقم الهاتف" : "Phone"}
                  </label>
                  <input
                    type="tel"
                    value={data.firstPartyPhone}
                    onChange={(e) => updateField("firstPartyPhone", e.target.value)}
                    placeholder={isArabic ? "رقم الجوال" : "Phone number"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                    dir="ltr"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "العنوان" : "Address"}
                  </label>
                  <input
                    type="text"
                    value={data.firstPartyAddress}
                    onChange={(e) => updateField("firstPartyAddress", e.target.value)}
                    placeholder={isArabic ? "العنوان الكامل" : "Full address"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "البريد الإلكتروني" : "Email"}
                  </label>
                  <input
                    type="email"
                    value={data.firstPartyEmail}
                    onChange={(e) => updateField("firstPartyEmail", e.target.value)}
                    placeholder="example@domain.com"
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* Second Party */}
            <div
              className="p-4 rounded-lg"
              style={{ background: "rgba(168, 85, 247, 0.05)", border: "1px solid rgba(168, 85, 247, 0.2)" }}
            >
              <h3 className="text-sm font-bold mb-3" style={{ color: "#a855f7" }}>
                {isArabic ? "الطرف الثاني" : "Second Party"}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "الاسم الكامل" : "Full Name"}
                  </label>
                  <input
                    type="text"
                    value={data.secondPartyName}
                    onChange={(e) => updateField("secondPartyName", e.target.value)}
                    placeholder={isArabic ? "اسم الطرف الثاني" : "Second party name"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "رقم الهوية" : "ID Number"}
                  </label>
                  <input
                    type="text"
                    value={data.secondPartyId}
                    onChange={(e) => updateField("secondPartyId", e.target.value)}
                    placeholder={isArabic ? "رقم الهوية" : "ID number"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "السجل التجاري" : "Commercial Reg."}
                  </label>
                  <input
                    type="text"
                    value={data.secondPartyCommercialReg}
                    onChange={(e) => updateField("secondPartyCommercialReg", e.target.value)}
                    placeholder={isArabic ? "رقم السجل التجاري" : "Commercial registration number"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div>
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "رقم الهاتف" : "Phone"}
                  </label>
                  <input
                    type="tel"
                    value={data.secondPartyPhone}
                    onChange={(e) => updateField("secondPartyPhone", e.target.value)}
                    placeholder={isArabic ? "رقم الجوال" : "Phone number"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                    dir="ltr"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "العنوان" : "Address"}
                  </label>
                  <input
                    type="text"
                    value={data.secondPartyAddress}
                    onChange={(e) => updateField("secondPartyAddress", e.target.value)}
                    placeholder={isArabic ? "العنوان الكامل" : "Full address"}
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className={labelClass} style={{ color: "#f5f3f8" }}>
                    {isArabic ? "البريد الإلكتروني" : "Email"}
                  </label>
                  <input
                    type="email"
                    value={data.secondPartyEmail}
                    onChange={(e) => updateField("secondPartyEmail", e.target.value)}
                    placeholder="example@domain.com"
                    className={inputClass}
                    style={{
                      background: "rgba(45, 31, 61, 0.5)",
                      border: "1px solid rgba(168, 85, 247, 0.3)",
                      color: "#f5f3f8",
                    }}
                    dir="ltr"
                  />
                </div>
                <div className="md:col-span-2">
                  <ImageUploader
                    label={isArabic ? "صورة الطرف الثاني (تظهر أعلى يسار العقد)" : "Second Party Image (Top Left)"}
                    onImageChange={(img) => updateField("secondPartyImage", img)}
                    image={data.secondPartyImage}
                  />
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="contract" className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className={labelClass} style={{ color: "#f5f3f8" }}>
                  {isArabic ? "رقم العقد" : "Contract Number"}
                </label>
                <input
                  type="text"
                  value={data.contractNumber}
                  onChange={(e) => updateField("contractNumber", e.target.value)}
                  placeholder={isArabic ? "مثال: 2024/001" : "e.g., 2024/001"}
                  className={inputClass}
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
              <div>
                <label className={labelClass} style={{ color: "#f5f3f8" }}>
                  {isArabic ? "تاريخ البداية" : "Start Date"}
                </label>
                <input
                  type="date"
                  value={data.contractStartDate}
                  onChange={(e) => updateField("contractStartDate", e.target.value)}
                  className={inputClass}
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
              <div>
                <label className={labelClass} style={{ color: "#f5f3f8" }}>
                  {isArabic ? "تاريخ الانتهاء" : "End Date"}
                </label>
                <input
                  type="date"
                  value={data.contractEndDate}
                  onChange={(e) => updateField("contractEndDate", e.target.value)}
                  className={inputClass}
                  style={{
                    background: "rgba(45, 31, 61, 0.5)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                    color: "#f5f3f8",
                  }}
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="legal" className="space-y-3">
            <div>
              <label className={labelClass} style={{ color: "#f5f3f8" }}>
                {isArabic ? "الاختصاص القضائي" : "Jurisdiction"}
              </label>
              <input
                type="text"
                value={data.jurisdiction}
                onChange={(e) => updateField("jurisdiction", e.target.value)}
                placeholder={isArabic ? "مثال: المملكة العربية السعودية" : "e.g., Saudi Arabia"}
                className={inputClass}
                style={{
                  background: "rgba(45, 31, 61, 0.5)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  color: "#f5f3f8",
                }}
              />
            </div>

            <div>
              <label className={labelClass} style={{ color: "#f5f3f8" }}>
                {isArabic ? "مدة الإخطار للإنهاء (بالأيام)" : "Termination Notice (days)"}
              </label>
              <input
                type="text"
                value={data.terminationNoticeDays}
                onChange={(e) => updateField("terminationNoticeDays", e.target.value)}
                placeholder={isArabic ? "مثال: 30" : "e.g., 30"}
                className={inputClass}
                style={{
                  background: "rgba(45, 31, 61, 0.5)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  color: "#f5f3f8",
                }}
              />
            </div>

            <div>
              <label className={labelClass} style={{ color: "#f5f3f8" }}>
                {isArabic ? "الشرط الجزائي" : "Penalty Clause"}
              </label>
              <input
                type="text"
                value={data.penaltyClause}
                onChange={(e) => updateField("penaltyClause", e.target.value)}
                placeholder={isArabic ? "اكتب الشرط الجزائي هنا" : "Write penalty clause here"}
                className={inputClass}
                style={{
                  background: "rgba(45, 31, 61, 0.5)",
                  border: "1px solid rgba(168, 85, 247, 0.3)",
                  color: "#f5f3f8",
                }}
              />
            </div>

            <div className="space-y-3 pt-3" style={{ borderTop: "1px solid rgba(168, 85, 247, 0.2)" }}>
              <h4 className="text-sm font-medium" style={{ color: "#f5f3f8" }}>
                {isArabic ? "بنود إضافية" : "Additional Clauses"}
              </h4>

              <div
                className="flex items-center justify-between p-3 rounded-lg"
                style={{ background: "rgba(168, 85, 247, 0.05)", border: "1px solid rgba(168, 85, 247, 0.15)" }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: "#f5f3f8" }}>
                    {isArabic ? "بند التحكيم" : "Arbitration Clause"}
                  </p>
                  <p className="text-xs" style={{ color: "#a89fb5" }}>
                    {isArabic ? "حل النزاعات عن طريق التحكيم" : "Resolve disputes through arbitration"}
                  </p>
                </div>
                <Switch
                  checked={data.arbitrationClause}
                  onCheckedChange={(checked) => updateField("arbitrationClause", checked)}
                />
              </div>

              <div
                className="flex items-center justify-between p-3 rounded-lg"
                style={{ background: "rgba(168, 85, 247, 0.05)", border: "1px solid rgba(168, 85, 247, 0.15)" }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: "#f5f3f8" }}>
                    {isArabic ? "بند السرية" : "Confidentiality Clause"}
                  </p>
                  <p className="text-xs" style={{ color: "#a89fb5" }}>
                    {isArabic ? "حماية المعلومات السرية" : "Protect confidential information"}
                  </p>
                </div>
                <Switch
                  checked={data.confidentialityClause}
                  onCheckedChange={(checked) => updateField("confidentialityClause", checked)}
                />
              </div>

              <div
                className="flex items-center justify-between p-3 rounded-lg"
                style={{ background: "rgba(168, 85, 247, 0.05)", border: "1px solid rgba(168, 85, 247, 0.15)" }}
              >
                <div>
                  <p className="text-sm font-medium" style={{ color: "#f5f3f8" }}>
                    {isArabic ? "بند القوة القاهرة" : "Force Majeure Clause"}
                  </p>
                  <p className="text-xs" style={{ color: "#a89fb5" }}>
                    {isArabic
                      ? "الإعفاء من المسؤولية في الظروف الاستثنائية"
                      : "Exemption for extraordinary circumstances"}
                  </p>
                </div>
                <Switch
                  checked={data.forceManjeureClause}
                  onCheckedChange={(checked) => updateField("forceManjeureClause", checked)}
                />
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
