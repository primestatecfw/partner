"use client"

import type React from "react"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Upload, X } from "lucide-react"

interface ImageUploaderProps {
  label: string
  onImageChange?: (image: string | null) => void
  onImageSelect?: (image: string | null) => void
  image?: string | null
  currentImage?: string | null
  isArabic?: boolean
}

export default function ImageUploader({
  label,
  onImageChange,
  onImageSelect,
  image,
  currentImage,
  isArabic = true,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = onImageChange || onImageSelect || (() => {})
  const currentImg = image ?? currentImage ?? null

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (event) => {
        handleChange(event.target?.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-foreground">{label}</label>

      {currentImg ? (
        <div
          className="relative rounded-lg overflow-hidden p-4"
          style={{
            border: "2px solid #a855f7",
            backgroundColor: "#1a1428",
            boxShadow: "0 0 15px rgba(168, 85, 247, 0.15)",
          }}
        >
          <img
            src={currentImg || "/placeholder.svg"}
            alt={label}
            className="max-h-32 w-auto mx-auto rounded"
            crossOrigin="anonymous"
          />
          <Button onClick={() => handleChange(null)} variant="destructive" size="sm" className="absolute top-2 right-2">
            <X className="h-3 w-3" />
          </Button>
        </div>
      ) : (
        <button
          onClick={() => inputRef.current?.click()}
          className="w-full p-6 text-center rounded-lg transition-all border-2 border-dashed"
          style={{
            borderColor: "#a855f7",
            backgroundColor: "#1a1428",
            color: "#a89fb5",
            cursor: "pointer",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#2d1f3d"
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "#1a1428"
          }}
        >
          <Upload className="h-6 w-6 mx-auto mb-2" />
          <p className="text-sm">{isArabic ? "اضغط لرفع صورة" : "Click to upload"}</p>
        </button>
      )}

      <input ref={inputRef} type="file" accept="image/*" onChange={handleImageChange} className="hidden" />
    </div>
  )
}
