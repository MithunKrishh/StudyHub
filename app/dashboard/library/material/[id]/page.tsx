"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SummaryViewer } from "@/components/summary-viewer"
import { ArrowLeft, Loader, FileText } from "lucide-react"

interface Material {
  _id: string
  title: string
  fileName: string
  fileType: string
  fileSize: number
  content: string
  createdAt: string
}

export default function MaterialPage() {
  const params = useParams()
  const router = useRouter()
  const [material, setMaterial] = useState<Material | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (params.id) {
      fetchMaterial()
    }
  }, [params.id])

  const fetchMaterial = async () => {
    try {
      const res = await fetch(`/api/materials/${params.id}`)
      if (!res.ok) throw new Error("Failed to fetch material")

      const data = await res.json()
      setMaterial(data.material)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load material")
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="p-8 flex items-center justify-center h-full">
        <Loader className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  if (error || !material) {
    return (
      <div className="p-8">
        <Button variant="outline" onClick={() => router.back()} className="mb-4">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Card className="p-8 text-center">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-destructive">{error || "Material not found"}</p>
        </Card>
      </div>
    )
  }

  // Decode base64 content
  let decodedContent = ""
  try {
    if (material.fileType.includes("text") || material.fileName.endsWith(".txt")) {
      decodedContent = Buffer.from(material.content, "base64").toString("utf-8")
    } else {
      decodedContent =
        "[Binary content - PDF, DOCX, or other document type]\n\nTo view this file, download it or open it in your default application."
    }
  } catch (e) {
    decodedContent = "[Unable to decode content]"
  }

  return (
    <div className="p-8">
      <Button variant="outline" onClick={() => router.back()} className="mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Library
      </Button>

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">{material.title}</h1>
        <p className="text-muted-foreground mt-2">
          {material.fileName} • {(material.fileSize / 1024).toFixed(2)} KB
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Summary Section */}
        <div className="lg:col-span-1">
          <SummaryViewer materialId={material._id} materialTitle={material.title} materialContent={decodedContent} />
        </div>

        {/* Content Preview */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <h2 className="text-lg font-bold mb-4">Content Preview</h2>
            <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
              <pre className="text-sm text-foreground whitespace-pre-wrap break-words font-mono">
                {decodedContent.substring(0, 2000)}
                {decodedContent.length > 2000 && (
                  <p className="text-muted-foreground mt-4">
                    ... (Content truncated - {decodedContent.length} characters total)
                  </p>
                )}
              </pre>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
