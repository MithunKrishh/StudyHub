"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { FileUpload } from "@/components/file-upload"
import { Plus, Trash2, FileText, Loader } from "lucide-react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import Link from "next/link"

interface Subject {
  _id: string
  name: string
  color: string
  materialCount: number
}

interface Material {
  _id: string
  title: string
  fileName: string
  fileSize: number
  createdAt: string
  hasSummary: boolean
}

export default function LibraryPage() {
  const [subjects, setSubjects] = useState<Subject[]>([])
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null)
  const [materials, setMaterials] = useState<Material[]>([])
  const [loading, setLoading] = useState(true)
  const [newSubjectName, setNewSubjectName] = useState("")
  const [creatingSubject, setCreatingSubject] = useState(false)

  useEffect(() => {
    fetchSubjects()
  }, [])

  useEffect(() => {
    if (selectedSubject) {
      fetchMaterials(selectedSubject._id)
    }
  }, [selectedSubject])

  const fetchSubjects = async () => {
    try {
      const res = await fetch("/api/subjects")
      const data = await res.json()
      setSubjects(data.subjects || [])
      if (data.subjects?.length > 0) {
        setSelectedSubject(data.subjects[0])
      }
    } catch (error) {
      console.error("Failed to fetch subjects:", error)
    } finally {
      setLoading(false)
    }
  }

  const fetchMaterials = async (subjectId: string) => {
    try {
      const res = await fetch(`/api/materials?subjectId=${subjectId}`)
      const data = await res.json()
      setMaterials(data.materials || [])
    } catch (error) {
      console.error("Failed to fetch materials:", error)
    }
  }

  const createSubject = async () => {
    if (!newSubjectName.trim()) return

    setCreatingSubject(true)
    try {
      const res = await fetch("/api/subjects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: newSubjectName }),
      })

      if (res.ok) {
        setNewSubjectName("")
        fetchSubjects()
      }
    } catch (error) {
      console.error("Failed to create subject:", error)
    } finally {
      setCreatingSubject(false)
    }
  }

  const deleteMaterial = async (materialId: string) => {
    try {
      const res = await fetch(`/api/materials/${materialId}`, {
        method: "DELETE",
      })

      if (res.ok) {
        fetchMaterials(selectedSubject!._id)
      }
    } catch (error) {
      console.error("Failed to delete material:", error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">Subject Library</h1>
        <p className="text-muted-foreground mt-2">Organize and manage your study materials by subject.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar - Subjects List */}
        <div className="lg:col-span-1">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold">Subjects</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" variant="ghost">
                    <Plus className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Create Subject</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <Input
                      placeholder="Subject name (e.g., Mathematics)"
                      value={newSubjectName}
                      onChange={(e) => setNewSubjectName(e.target.value)}
                    />
                    <Button
                      onClick={createSubject}
                      disabled={creatingSubject || !newSubjectName.trim()}
                      className="w-full"
                    >
                      {creatingSubject ? "Creating..." : "Create"}
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-2">
              {subjects.map((subject) => (
                <button
                  key={subject._id}
                  onClick={() => setSelectedSubject(subject)}
                  className={`w-full text-left p-3 rounded-lg border-2 transition-all ${
                    selectedSubject?._id === subject._id
                      ? "border-primary bg-primary/5"
                      : "border-transparent hover:border-border"
                  }`}
                >
                  <div className="w-3 h-3 rounded-full mb-2" style={{ backgroundColor: subject.color }} />
                  <p className="font-medium text-sm">{subject.name}</p>
                  <p className="text-xs text-muted-foreground">{subject.materialCount} materials</p>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content - Materials */}
        <div className="lg:col-span-3 space-y-6">
          {selectedSubject && (
            <>
              {/* Upload Section */}
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Upload Material</h3>
                <FileUpload
                  subjectId={selectedSubject._id}
                  onUploadSuccess={() => fetchMaterials(selectedSubject._id)}
                />
              </Card>

              {/* Materials List */}
              <div>
                <h3 className="text-lg font-bold mb-4">Materials in {selectedSubject.name}</h3>

                {materials.length === 0 ? (
                  <Card className="p-8 text-center">
                    <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No materials yet. Upload your first study material above.</p>
                  </Card>
                ) : (
                  <div className="space-y-3">
                    {materials.map((material) => (
                      <Card
                        key={material._id}
                        className="p-4 flex items-center justify-between hover:shadow-md transition-shadow cursor-pointer"
                      >
                        <Link href={`/dashboard/library/material/${material._id}`} className="flex-1">
                          <div className="flex-1">
                            <h4 className="font-medium hover:text-primary">{material.title}</h4>
                            <p className="text-xs text-muted-foreground">
                              {material.fileName} • {(material.fileSize / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </Link>
                        <div className="flex items-center gap-2">
                          {material.hasSummary && (
                            <span className="text-xs bg-accent/20 text-accent px-2 py-1 rounded">Summarized</span>
                          )}
                          <Button variant="ghost" size="sm" onClick={() => deleteMaterial(material._id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
