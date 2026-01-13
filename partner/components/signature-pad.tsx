"use client"

import type React from "react"

import { useEffect, useRef, forwardRef, useImperativeHandle } from "react"
import { Button } from "@/components/ui/button"

interface SignaturePadProps {
  onSignatureChange?: (signature: string) => void
  isArabic?: boolean
}

const SignaturePad = forwardRef<any, SignaturePadProps>(({ onSignatureChange, isArabic = true }, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const isDrawing = useRef(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * 2
    canvas.height = rect.height * 2
    const ctx = canvas.getContext("2d")
    if (ctx) {
      ctx.scale(2, 2)
      ctx.lineCap = "round"
      ctx.lineJoin = "round"
      ctx.lineWidth = 2.5
      ctx.strokeStyle = "#a855f7"
      ctx.fillStyle = "#1a1428"
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
  }, [])

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    isDrawing.current = true
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const clientX = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX
    const clientY = "touches" in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY

    ctx.beginPath()
    ctx.moveTo(clientX - rect.left, clientY - rect.top)
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing.current) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const clientX = "touches" in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX
    const clientY = "touches" in e ? e.touches[0].clientY : (e as React.MouseEvent).clientY

    ctx.lineTo(clientX - rect.left, clientY - rect.top)
    ctx.stroke()
  }

  const stopDrawing = () => {
    isDrawing.current = false
    if (canvasRef.current && onSignatureChange) {
      onSignatureChange(canvasRef.current.toDataURL())
    }
  }

  useImperativeHandle(ref, () => ({
    clear: () => {
      const canvas = canvasRef.current
      if (canvas) {
        const ctx = canvas.getContext("2d")
        if (ctx) {
          ctx.fillStyle = "#1a1428"
          ctx.fillRect(0, 0, canvas.width, canvas.height)
          onSignatureChange?.("")
        }
      }
    },
  }))

  return (
    <div className="space-y-3">
      <div
        className="rounded-lg overflow-hidden"
        style={{
          border: "2px solid #a855f7",
          boxShadow: "0 0 15px rgba(168, 85, 247, 0.2)",
        }}
      >
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-48 cursor-crosshair"
          style={{ backgroundColor: "#1a1428" }}
        />
      </div>
      <Button
        onClick={() => {
          if (canvasRef.current) {
            const ctx = canvasRef.current.getContext("2d")
            if (ctx) {
              ctx.fillStyle = "#1a1428"
              ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)
              onSignatureChange?.("")
            }
          }
        }}
        className="w-full bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
      >
        {isArabic ? "امسح التوقيع" : "Clear Signature"}
      </Button>
    </div>
  )
})

SignaturePad.displayName = "SignaturePad"

export default SignaturePad
