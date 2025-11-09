"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Loader, Zap, Copy, Download } from "lucide-react"

interface SummaryViewerProps {
  materialId: string
  materialTitle: string
  materialContent: string
}

export function SummaryViewer({ materialId, materialTitle, materialContent }: SummaryViewerProps) {
  const [summary, setSummary] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetchSummary()
  }, [materialId])

  const fetchSummary = async () => {
    try {
      setLoading(true)
      const res = await fetch(`/api/summaries/${materialId}`)
      const data = await res.json()
      setSummary(data.summary?.summary || null)
    } catch (err) {
      console.error("Failed to fetch summary:", err)
    } finally {
      setLoading(false)
    }
  }

  const generateSummary = async () => {
    setError(null)
    setGenerating(true)

    try {
      const res = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          materialId,
          content: materialContent,
        }),
      })

      if (!res.ok) throw new Error("Failed to generate summary")

      const data = await res.json()
      setSummary(data.summary.text)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate summary")
    } finally {
      setGenerating(false)
    }
  }

  const handleCopy = () => {
    if (summary) {
      navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleDownload = () => {
    if (summary) {
      const element = document.createElement("a")
      const file = new Blob([summary], { type: "text/plain" })
      element.href = URL.createObjectURL(file)
      element.download = `${materialTitle}-summary.txt`
      document.body.appendChild(element)
      element.click()
      document.body.removeChild(element)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader className="h-6 w-6 animate-spin text-primary" />
      </div>
    )
  }

  if (!summary) {
    return (
      <Card className="p-6">
        <div className="text-center">
          <Zap className="h-12 w-12 mx-auto mb-4 text-accent" />
          <h3 className="text-lg font-bold mb-2">AI Summary</h3>
          <p className="text-muted-foreground mb-4">
            Generate an AI-powered summary of this material for quick studying.
          </p>
          {error && <div className="p-3 bg-destructive/10 text-destructive rounded-md text-sm mb-4">{error}</div>}
          <Button
            onClick={generateSummary}
            disabled={generating}
            className="bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {generating ? (
              <>
                <Loader className="h-4 w-4 mr-2 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4 mr-2" />
                Generate Summary
              </>
            )}
          </Button>
        </div>
      </Card>
    )
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold">AI Summary</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleCopy} title={copied ? "Copied!" : "Copy to clipboard"}>
            <Copy className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="prose prose-sm max-w-none">
        <div className="whitespace-pre-wrap text-foreground leading-relaxed">{summary}</div>
      </div>
    </Card>
  )
}
