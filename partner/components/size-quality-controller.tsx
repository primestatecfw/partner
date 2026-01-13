"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Download } from "lucide-react"

interface SizeQualityControllerProps {
  isArabic: boolean
  onConfirm: (scale: number, quality: string) => void
}

export default function SizeQualityController({ isArabic, onConfirm }: SizeQualityControllerProps) {
  const [scale, setScale] = useState(100)
  const [quality, setQuality] = useState<"high" | "ultra">("high")
  const [previewDimensions, setPreviewDimensions] = useState({ width: 1528, height: 2162 })

  const handleScaleChange = (value: number[]) => {
    const newScale = value[0]
    setScale(newScale)
    setPreviewDimensions({
      width: Math.round(1528 * (newScale / 100)),
      height: Math.round(2162 * (newScale / 100)),
    })
  }

  const presets = [
    { label: "50%", value: 50 },
    { label: "75%", value: 75 },
    { label: "100%", value: 100 },
    { label: "150%", value: 150 },
    { label: "200%", value: 200 },
  ]

  return (
    <Card
      style={{
        background: "linear-gradient(135deg, rgba(26, 20, 40, 0.95), rgba(15, 10, 26, 0.98))",
        border: "1px solid rgba(168, 85, 247, 0.3)",
        backdropFilter: "blur(20px)",
      }}
    >
      <CardHeader style={{ borderBottom: "1px solid rgba(168, 85, 247, 0.2)" }}>
        <CardTitle style={{ color: "#d8b4fe" }}>
          {isArabic ? "تحديد حجم وجودة الصورة" : "Image Size & Quality Settings"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        {/* Quality Selection */}
        <div>
          <label
            style={{ color: "#f5f3f8", marginBottom: "12px", display: "block", fontWeight: 500, fontSize: "14px" }}
          >
            {isArabic ? "مستوى الجودة:" : "Quality Level:"}
          </label>
          <div className="flex gap-3">
            {["high", "ultra"].map((q) => (
              <Button
                key={q}
                onClick={() => setQuality(q as "high" | "ultra")}
                className="flex-1 rounded-xl py-5"
                style={{
                  background: quality === q ? "linear-gradient(135deg, #a855f7, #7c3aed)" : "rgba(168, 85, 247, 0.15)",
                  border: `1px solid ${quality === q ? "#a855f7" : "rgba(168, 85, 247, 0.3)"}`,
                  color: quality === q ? "#fff" : "#d8b4fe",
                  fontWeight: 600,
                }}
              >
                {q === "high" ? (isArabic ? "عالية (4K)" : "High (4K)") : isArabic ? "فائقة (8K+)" : "Ultra (8K+)"}
              </Button>
            ))}
          </div>
          <p style={{ color: "#a89fb5", fontSize: "12px", marginTop: "8px" }}>
            {quality === "ultra"
              ? isArabic
                ? "جودة فائقة بدقة 8K+ - للأرشفة الاحترافية"
                : "Ultra quality 8K+ - for professional archival"
              : isArabic
                ? "جودة عالية 4K - توازن مثالي بين الحجم والجودة"
                : "High quality 4K - perfect balance"}
          </p>
        </div>

        {/* Size Control */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <label style={{ color: "#f5f3f8", fontWeight: 500, fontSize: "14px" }}>
              {isArabic ? "حجم الصورة:" : "Image Size:"}
            </label>
            <span style={{ color: "#a855f7", fontWeight: "bold", fontSize: "14px" }}>{scale}%</span>
          </div>
          <Slider value={[scale]} onValueChange={handleScaleChange} min={50} max={200} step={10} className="w-full" />
          <p style={{ color: "#a89fb5", fontSize: "12px", marginTop: "8px" }}>
            {isArabic ? "اسحب للتحكم في حجم الصورة" : "Drag to adjust image size"}
          </p>
        </div>

        {/* Quick Presets */}
        <div>
          <p style={{ color: "#f5f3f8", marginBottom: "10px", fontWeight: 500, fontSize: "12px" }}>
            {isArabic ? "اختيارات سريعة:" : "Quick Presets:"}
          </p>
          <div className="grid grid-cols-5 gap-2">
            {presets.map((preset) => (
              <Button
                key={preset.value}
                onClick={() => handleScaleChange([preset.value])}
                variant="outline"
                className="text-sm rounded-lg py-2"
                style={{
                  background: scale === preset.value ? "rgba(168, 85, 247, 0.3)" : "rgba(168, 85, 247, 0.1)",
                  border: `1px solid ${scale === preset.value ? "#a855f7" : "rgba(168, 85, 247, 0.2)"}`,
                  color: "#d8b4fe",
                }}
              >
                {preset.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Dimensions Preview */}
        <div
          style={{
            padding: "12px",
            borderRadius: "8px",
            background: "rgba(0, 0, 0, 0.3)",
            border: "1px solid rgba(168, 85, 247, 0.2)",
          }}
        >
          <p style={{ color: "#a89fb5", fontSize: "11px", marginBottom: "6px" }}>
            {isArabic ? "الأبعاد النهائية:" : "Final Dimensions:"}
          </p>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <span style={{ color: "#a855f7", fontWeight: "bold", fontSize: "16px" }}>
              {previewDimensions.width} × {previewDimensions.height}
            </span>
            <span style={{ color: "#6b7280", fontSize: "12px" }}>px (16:9 {isArabic ? "النسبة" : "ratio"})</span>
          </div>
        </div>

        {/* Confirm Button */}
        <Button
          onClick={() => onConfirm(scale / 100, quality)}
          className="w-full justify-center gap-2 rounded-xl py-6 text-base font-bold transition-all"
          style={{
            background: "linear-gradient(135deg, #a855f7, #7c3aed)",
            color: "#fff",
            boxShadow: "0 4px 20px rgba(168, 85, 247, 0.4)",
          }}
        >
          <Download className="h-5 w-5" />
          {isArabic ? "تطبيق وعرض المعاينة" : "Apply & Preview"}
        </Button>
      </CardContent>
    </Card>
  )
}
