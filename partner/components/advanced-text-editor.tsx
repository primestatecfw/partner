"use client"

import { useState, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Bold, Trash2, Copy, ArrowUp, ArrowDown, Type } from "lucide-react"

interface TextSegment {
  id: string
  text: string
  fontFamily: string
  fontSize: number
  color: string
  isBold: boolean
}

interface AdvancedTextEditorProps {
  onTextChange: (segments: TextSegment[]) => void
  segments?: TextSegment[]
  textSegments?: TextSegment[]
  isArabic?: boolean
}

const FONTS = [
  { label: "Arabic Typesetting", value: "'Arabic Typesetting', serif" },
  { label: "Segoe UI", value: "'Segoe UI', sans-serif" },
  { label: "Cairo", value: "'Cairo', sans-serif" },
  { label: "Simplified Arabic", value: "'Simplified Arabic', serif" },
  { label: "Traditional Arabic", value: "'Traditional Arabic', serif" },
  { label: "Droid Arabic Kufi", value: "'Droid Arabic Kufi', sans-serif" },
  { label: "Georgia", value: "'Georgia', serif" },
  { label: "Times New Roman", value: "'Times New Roman', serif" },
]

export default function AdvancedTextEditor({
  onTextChange,
  segments,
  textSegments,
  isArabic = true,
}: AdvancedTextEditorProps) {
  const actualSegments = segments || textSegments || []

  const [fullText, setFullText] = useState("")
  const [selectedRange, setSelectedRange] = useState<{ start: number; end: number } | null>(null)
  const [showFormatting, setShowFormatting] = useState(false)
  const textAreaRef = useRef<HTMLTextAreaElement>(null)

  const handleSelection = () => {
    if (!textAreaRef.current) return
    const start = textAreaRef.current.selectionStart
    const end = textAreaRef.current.selectionEnd

    if (start !== end) {
      setSelectedRange({ start, end })
      setShowFormatting(true)
    }
  }

  const getSelectedText = () => {
    if (!selectedRange) return ""
    return fullText.substring(selectedRange.start, selectedRange.end)
  }

  const applyFormatting = (updates: Partial<TextSegment>) => {
    if (!selectedRange) return

    const selectedText = getSelectedText()
    if (!selectedText.trim()) return

    const before = fullText.substring(0, selectedRange.start)
    const after = fullText.substring(selectedRange.end)
    setFullText(before + after)

    const newSegment: TextSegment = {
      id: `seg-${Date.now()}-${Math.random()}`,
      text: selectedText,
      fontFamily: updates.fontFamily || "'Segoe UI', sans-serif",
      fontSize: updates.fontSize || 14,
      color: updates.color || "#d8b4fe",
      isBold: updates.isBold || false,
    }

    onTextChange([...actualSegments, newSegment])
    setSelectedRange(null)
    setShowFormatting(false)
  }

  const addPlainText = () => {
    if (!fullText.trim()) return
    const newSegment: TextSegment = {
      id: `seg-${Date.now()}`,
      text: fullText,
      fontFamily: "'Segoe UI', sans-serif",
      fontSize: 14,
      color: "#d8b4fe",
      isBold: false,
    }
    onTextChange([...actualSegments, newSegment])
    setFullText("")
  }

  const deleteSegment = (id: string) => {
    onTextChange(actualSegments.filter((s) => s.id !== id))
  }

  const updateSegment = (id: string, updates: Partial<TextSegment>) => {
    onTextChange(actualSegments.map((s) => (s.id === id ? { ...s, ...updates } : s)))
  }

  const updateSegmentText = (id: string, newText: string) => {
    onTextChange(actualSegments.map((s) => (s.id === id ? { ...s, text: newText } : s)))
  }

  const duplicateSegment = (segment: TextSegment) => {
    const newSegment = {
      ...segment,
      id: `seg-${Date.now()}-${Math.random()}`,
    }
    onTextChange([...actualSegments, newSegment])
  }

  const moveSegmentUp = (index: number) => {
    if (index === 0) return
    const newSegments = [...actualSegments]
    ;[newSegments[index - 1], newSegments[index]] = [newSegments[index], newSegments[index - 1]]
    onTextChange(newSegments)
  }

  const moveSegmentDown = (index: number) => {
    if (index === actualSegments.length - 1) return
    const newSegments = [...actualSegments]
    ;[newSegments[index], newSegments[index + 1]] = [newSegments[index + 1], newSegments[index]]
    onTextChange(newSegments)
  }

  return (
    <Card className="border-primary/30 bg-card/50 backdrop-blur-md hover:bg-card/70 transition-colors">
      <CardHeader className="border-b border-primary/20">
        <CardTitle className="text-primary text-lg flex items-center gap-2">
          <Type className="h-5 w-5" />
          {isArabic ? "محرر النصوص" : "Text Editor"}
        </CardTitle>
        <p className="text-sm text-muted-foreground mt-2">
          {isArabic
            ? "اكتب النص كاملاً، ثم اختر أي جزء وغير خصائصه - كل شيء قابل للتعديل"
            : "Write the full text, select any part to change its properties - everything is editable"}
        </p>
      </CardHeader>
      <CardContent className="space-y-6 pt-6">
        {/* Main Text Area */}
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">
            {isArabic ? "اكتب نص العقد هنا" : "Write contract text here"}
          </label>
          <textarea
            ref={textAreaRef}
            value={fullText}
            onChange={(e) => setFullText(e.target.value)}
            onMouseUp={handleSelection}
            onKeyUp={handleSelection}
            placeholder={
              isArabic
                ? "اكتب النص الكامل للعقد هنا... بعدها اختر أي جزء وغيّر خصائصه أو أضفه كاملاً"
                : "Write the full contract text here... then select any part to change its properties or add it all"
            }
            className="w-full rounded-lg border border-primary/30 bg-input px-4 py-3 text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all resize-none font-serif"
            rows={8}
            dir={isArabic ? "rtl" : "ltr"}
            style={{
              direction: isArabic ? "rtl" : "ltr",
              textAlign: isArabic ? "right" : "left",
            }}
          />
          <p className="text-xs text-muted-foreground">
            {selectedRange &&
              `${isArabic ? "تم تحديد:" : "Selected:"} "${getSelectedText().substring(0, 50)}${getSelectedText().length > 50 ? "..." : ""}" (${selectedRange.end - selectedRange.start} ${isArabic ? "حرف" : "chars"})`}
          </p>
        </div>

        {/* Formatting Options for Selected Text */}
        {showFormatting && selectedRange && (
          <div className="p-4 rounded-lg border border-accent bg-accent/10 space-y-3">
            <p className="text-sm font-semibold text-accent">
              {isArabic ? "تنسيق النص المحدد" : "Format Selected Text"}
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                  {isArabic ? "نوع الخط" : "Font Family"}
                </label>
                <select
                  onChange={(e) =>
                    applyFormatting({
                      fontFamily: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-primary/20 bg-input px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">{isArabic ? "اختر خط..." : "Select font..."}</option>
                  {FONTS.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                  {isArabic ? "حجم الخط" : "Font Size"}
                </label>
                <select
                  onChange={(e) =>
                    applyFormatting({
                      fontSize: Number.parseInt(e.target.value),
                    })
                  }
                  className="w-full rounded-lg border border-primary/20 bg-input px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option value="">{isArabic ? "اختر الحجم..." : "Select size..."}</option>
                  {[10, 12, 14, 16, 18, 20, 24, 28, 32].map((size) => (
                    <option key={size} value={size}>
                      {size}px
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                  {isArabic ? "اللون" : "Color"}
                </label>
                <input
                  type="color"
                  onChange={(e) =>
                    applyFormatting({
                      color: e.target.value,
                    })
                  }
                  defaultValue="#d8b4fe"
                  className="w-full h-9 rounded-lg cursor-pointer border border-primary/20"
                />
              </div>

              <div className="flex items-end">
                <Button
                  onClick={() =>
                    applyFormatting({
                      isBold: true,
                    })
                  }
                  className="w-full gap-2 bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
                  size="sm"
                >
                  <Bold className="h-4 w-4" />
                  {isArabic ? "غامق" : "Bold"}
                </Button>
              </div>
            </div>

            <div className="flex gap-2 pt-2">
              <Button onClick={() => setShowFormatting(false)} variant="outline" size="sm" className="flex-1">
                {isArabic ? "إلغاء" : "Cancel"}
              </Button>
            </div>
          </div>
        )}

        {/* Add Full Text as Single Segment */}
        <Button
          onClick={addPlainText}
          disabled={!fullText.trim()}
          className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
        >
          {isArabic ? "إضافة النص كاملاً" : "Add Full Text"}
        </Button>

        {/* Display Segments */}
        <div className="space-y-3 pt-4 border-t border-primary/20">
          <h3 className="text-sm font-semibold text-foreground">
            {isArabic ? "الفقرات المضافة:" : "Added Paragraphs:"} ({actualSegments.length})
          </h3>
          {actualSegments.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-4">
              {isArabic ? "لم تضف أي نصوص بعد - اكتب في المربع أعلاه" : "No text added yet - write in the box above"}
            </p>
          ) : (
            <div className="space-y-3">
              {actualSegments.map((segment, index) => (
                <div key={segment.id} className="p-3 rounded-lg border border-primary/20 bg-background/50 space-y-2">
                  <textarea
                    value={segment.text}
                    onChange={(e) => updateSegmentText(segment.id, e.target.value)}
                    className="w-full p-3 rounded-lg bg-background border border-primary/10 resize-none focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    rows={3}
                    dir={isArabic ? "rtl" : "ltr"}
                    style={{
                      fontFamily: segment.fontFamily,
                      fontSize: `${segment.fontSize}px`,
                      color: segment.color,
                      fontWeight: segment.isBold ? "bold" : "normal",
                      textAlign: isArabic ? "right" : "left",
                      lineHeight: "1.8",
                    }}
                  />

                  {/* Edit Controls */}
                  <div className="grid grid-cols-4 gap-2">
                    <select
                      value={segment.fontFamily}
                      onChange={(e) => updateSegment(segment.id, { fontFamily: e.target.value })}
                      className="col-span-2 rounded-lg border border-primary/20 bg-input px-2 py-1 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {FONTS.map((font) => (
                        <option key={font.value} value={font.value}>
                          {font.label}
                        </option>
                      ))}
                    </select>

                    <select
                      value={segment.fontSize}
                      onChange={(e) => updateSegment(segment.id, { fontSize: Number.parseInt(e.target.value) })}
                      className="rounded-lg border border-primary/20 bg-input px-2 py-1 text-xs text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {[10, 12, 14, 16, 18, 20, 24, 28, 32].map((size) => (
                        <option key={size} value={size}>
                          {size}px
                        </option>
                      ))}
                    </select>

                    <input
                      type="color"
                      value={segment.color}
                      onChange={(e) => updateSegment(segment.id, { color: e.target.value })}
                      className="h-8 rounded-lg cursor-pointer border border-primary/20"
                    />
                  </div>

                  {/* More Options */}
                  <div className="flex gap-2 flex-wrap">
                    <Button
                      onClick={() => updateSegment(segment.id, { isBold: !segment.isBold })}
                      variant={segment.isBold ? "default" : "outline"}
                      size="sm"
                      className="text-xs"
                    >
                      <Bold className="h-3 w-3" />
                      {segment.isBold ? (isArabic ? "غامق" : "Bold") : isArabic ? "عادي" : "Normal"}
                    </Button>
                    <Button
                      onClick={() => moveSegmentUp(index)}
                      variant="outline"
                      size="sm"
                      disabled={index === 0}
                      className="text-xs"
                    >
                      <ArrowUp className="h-3 w-3" />
                    </Button>
                    <Button
                      onClick={() => moveSegmentDown(index)}
                      variant="outline"
                      size="sm"
                      disabled={index === actualSegments.length - 1}
                      className="text-xs"
                    >
                      <ArrowDown className="h-3 w-3" />
                    </Button>
                    <Button onClick={() => duplicateSegment(segment)} variant="outline" size="sm" className="text-xs">
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      onClick={() => deleteSegment(segment.id)}
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
