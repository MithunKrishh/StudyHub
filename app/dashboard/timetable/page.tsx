"use client"

import { useState, useEffect } from "react"
import { TimetableForm } from "@/components/timetable-form"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, RefreshCw } from "lucide-react"

interface ScheduleBlock {
  subject: string
  startTime: string
  endTime: string
  duration: number
  type: "study" | "break"
}

interface Timetable {
  schedule: ScheduleBlock[]
  subjects: string[]
  studyHoursPerDay: number
}

export default function TimetablePage() {
  const [timetable, setTimetable] = useState<Timetable | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchTimetable()
  }, [])

  const fetchTimetable = async () => {
    try {
      const res = await fetch("/api/timetables")
      const data = await res.json()
      setTimetable(data.timetable)
    } catch (err) {
      console.error("Failed to fetch timetable:", err)
    }
  }

  const handleCreateTimetable = async (config: any) => {
    setError(null)
    setLoading(true)

    try {
      const res = await fetch("/api/timetables", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      })

      if (!res.ok) throw new Error("Failed to create timetable")

      const data = await res.json()
      setTimetable(data.timetable)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create timetable")
    } finally {
      setLoading(false)
    }
  }

  const downloadTimetable = () => {
    if (!timetable) return

    let content = "STUDY TIMETABLE\n\n"
    content += `Total Study Hours Per Day: ${timetable.studyHoursPerDay}\n`
    content += `Subjects: ${timetable.subjects.join(", ")}\n\n`
    content += "SCHEDULE:\n"
    content += "─".repeat(60) + "\n"

    timetable.schedule.forEach((block) => {
      const typeLabel = block.type === "study" ? "STUDY" : "BREAK"
      content += `${block.startTime} - ${block.endTime} | ${typeLabel}: ${block.subject} (${block.duration}min)\n`
    })

    const element = document.createElement("a")
    const file = new Blob([content], { type: "text/plain" })
    element.href = URL.createObjectURL(file)
    element.download = "study-timetable.txt"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">Study Timetable</h1>
        <p className="text-muted-foreground mt-2">Create a personalized study schedule based on your preferences.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-1">
          <TimetableForm onSubmit={handleCreateTimetable} loading={loading} />
        </div>

        {/* Timetable Display */}
        <div className="lg:col-span-2">
          {error && (
            <Card className="p-4 bg-destructive/10 border-destructive/20 mb-6">
              <p className="text-destructive text-sm">{error}</p>
            </Card>
          )}

          {timetable ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Your Schedule</h2>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={downloadTimetable}>
                    <Download className="h-4 w-4 mr-2" />
                    Download
                  </Button>
                </div>
              </div>

              {/* Schedule Blocks */}
              <div className="space-y-2">
                {timetable.schedule.map((block, index) => (
                  <Card
                    key={index}
                    className={`p-4 ${
                      block.type === "break"
                        ? "bg-muted border-muted-foreground/20"
                        : "bg-card hover:shadow-md transition-shadow"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold text-primary">
                            {block.startTime} - {block.endTime}
                          </span>
                          <span
                            className={`text-sm font-medium px-2 py-1 rounded ${
                              block.type === "break"
                                ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {block.type === "break" ? "BREAK" : "STUDY"}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{block.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">{block.duration} min</p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Summary Stats */}
              <Card className="p-4 bg-primary/5 border-primary/20 mt-6">
                <h3 className="font-bold mb-3">Schedule Summary</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Study Time</p>
                    <p className="text-lg font-bold">{timetable.studyHoursPerDay} hours</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Subjects</p>
                    <p className="text-lg font-bold">{timetable.subjects.length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Study Sessions</p>
                    <p className="text-lg font-bold">{timetable.schedule.filter((b) => b.type === "study").length}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Break Time</p>
                    <p className="text-lg font-bold">
                      {timetable.schedule.filter((b) => b.type === "break").reduce((sum, b) => sum + b.duration, 0)} min
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            <Card className="p-8 text-center">
              <RefreshCw className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">Create a timetable to see your personalized schedule.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
