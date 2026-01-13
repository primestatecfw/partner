"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface TextBlock {
  id: string
  text: string
  fontFamily: string
  fontSize: number
  color: string
  fontWeight: "normal" | "bold"
  isBold: boolean
}

interface TextEditorProps {
  onBlocksChange: (blocks: TextBlock[]) => void
  blocks: TextBlock[]
}

const FONTS = [
  { label: "Arabic Typesetting", value: "'Arabic Typesetting', serif" },
  { label: "Segoe UI", value: "'Segoe UI', sans-serif" },
  { label: "Cairo", value: "'Cairo', sans-serif" },
  { label: "Simplified Arabic", value: "'Simplified Arabic', serif" },
  { label: "Traditional Arabic", value: "'Traditional Arabic', serif" },
  { label: "Droid Arabic Kufi", value: "'Droid Arabic Kufi', sans-serif" },
]

export default function TextEditor({ onBlocksChange, blocks }: TextEditorProps) {
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null)
  const [newText, setNewText] = useState("")

  const addTextBlock = () => {
    if (!newText.trim()) return
    const newBlock: TextBlock = {
      id: `block-${Date.now()}`,
      text: newText,
      fontFamily: FONTS[0].value,
      fontSize: 16,
      color: "#d8b4fe",
      fontWeight: "normal",
      isBold: false,
    }
    onBlocksChange([...blocks, newBlock])
    setNewText("")
  }

  const updateBlock = (id: string, updates: Partial<TextBlock>) => {
    onBlocksChange(blocks.map((b) => (b.id === id ? { ...b, ...updates } : b)))
  }

  const deleteBlock = (id: string) => {
    onBlocksChange(blocks.filter((b) => b.id !== id))
  }

  return (
    <Card className="border-primary/30 bg-card/50 backdrop-blur-md">
      <CardContent className="space-y-4 pt-6">
        {/* Add New Text Block */}
        <div className="space-y-3 p-4 rounded-lg border border-primary/20 bg-background/50">
          <label className="text-sm font-semibold text-foreground">أضف نصاً جديداً</label>
          <textarea
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
            placeholder="اكتب النص هنا..."
            className="w-full rounded-lg border border-primary/20 bg-input px-3 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
            rows={3}
          />
          <Button
            onClick={addTextBlock}
            disabled={!newText.trim()}
            className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
          >
            إضافة
          </Button>
        </div>

        {/* Text Blocks List */}
        <div className="space-y-3">
          {blocks.map((block) => (
            <div
              key={block.id}
              className={`p-4 rounded-lg border transition-all cursor-pointer ${
                selectedBlockId === block.id
                  ? "border-primary bg-primary/10"
                  : "border-primary/20 bg-background/50 hover:bg-background/70"
              }`}
              onClick={() => setSelectedBlockId(block.id)}
            >
              <div className="flex items-start justify-between mb-3">
                <div
                  className="flex-1 p-3 rounded-lg bg-background border border-primary/20"
                  style={{
                    fontFamily: block.fontFamily,
                    fontSize: `${block.fontSize}px`,
                    color: block.color,
                    fontWeight: block.isBold ? "bold" : "normal",
                    lineHeight: "1.8",
                  }}
                >
                  {block.text}
                </div>
                <Button
                  onClick={(e) => {
                    e.stopPropagation()
                    deleteBlock(block.id)
                  }}
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10 ml-2"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>

              {selectedBlockId === block.id && (
                <div className="space-y-3 pt-3 border-t border-primary/20">
                  {/* Font Family */}
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-2 block">نوع الخط</label>
                    <select
                      value={block.fontFamily}
                      onChange={(e) => updateBlock(block.id, { fontFamily: e.target.value })}
                      className="w-full rounded-lg border border-primary/20 bg-input px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      {FONTS.map((font) => (
                        <option key={font.value} value={font.value}>
                          {font.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Font Size */}
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                      حجم الخط: {block.fontSize}px
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="48"
                      value={block.fontSize}
                      onChange={(e) => updateBlock(block.id, { fontSize: Number.parseInt(e.target.value) })}
                      className="w-full"
                    />
                  </div>

                  {/* Color */}
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-2 block">اللون</label>
                    <input
                      type="color"
                      value={block.color}
                      onChange={(e) => updateBlock(block.id, { color: e.target.value })}
                      className="w-full h-10 rounded-lg cursor-pointer border border-primary/20"
                    />
                  </div>

                  {/* Bold */}
                  <div>
                    <Button
                      onClick={() => updateBlock(block.id, { isBold: !block.isBold })}
                      variant={block.isBold ? "default" : "outline"}
                      className="w-full"
                    >
                      {block.isBold ? "✓" : ""} غامق
                    </Button>
                  </div>

                  {/* Edit Text */}
                  <div>
                    <label className="text-xs font-semibold text-muted-foreground mb-2 block">تعديل النص</label>
                    <textarea
                      value={block.text}
                      onChange={(e) => updateBlock(block.id, { text: e.target.value })}
                      className="w-full rounded-lg border border-primary/20 bg-input px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                      rows={2}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
