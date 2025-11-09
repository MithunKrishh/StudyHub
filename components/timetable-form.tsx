"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { X, Plus } from "lucide-react"

interface TimetableFormProps {
  onSubmit: (config: any) => Promise<void>
  loading: boolean
}

export function TimetableForm({ onSubmit, loading }: TimetableFormProps) {
  const [subjects, setSubjects] = useState<string[]>([""])
  const [studyHoursPerDay, setStudyHoursPerDay] = useState(2)
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("17:00")
  const [breaks, setBreaks] = useState(15)
  const [priority, setPriority] = useState<"balanced" | "subjects" | "breaks">("balanced")

  const handleAddSubject = () => {
    setSubjects([...subjects, ""])
  }

  const handleRemoveSubject = (index: number) => {
    setSubjects(subjects.filter((_, i) => i !== index))
  }

  const handleSubjectChange = (index: number, value: string) => {
    const newSubjects = [...subjects]
    newSubjects[index] = value
    setSubjects(newSubjects)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validSubjects = subjects.filter((s) => s.trim())
    if (validSubjects.length === 0) {
      alert("Please add at least one subject")
      return
    }

    await onSubmit({
      subjects: validSubjects,
      studyHoursPerDay,
      startTime,
      endTime,
      breaks,
      priority,
    })
  }

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium mb-2">Subjects to Study</label>
          <div className="space-y-2">
            {subjects.map((subject, index) => (
              <div key={index} className="flex gap-2">
                <Input
                  placeholder={`Subject ${index + 1}`}
                  value={subject}
                  onChange={(e) => handleSubjectChange(index, e.target.value)}
                />
                {subjects.length > 1 && (
                  <Button type="button" variant="outline" size="icon" onClick={() => handleRemoveSubject(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={handleAddSubject} className="w-full bg-transparent">
              <Plus className="h-4 w-4 mr-2" />
              Add Subject
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Study Hours Per Day</label>
            <Input
              type="number"
              min="1"
              max="12"
              value={studyHoursPerDay}
              onChange={(e) => setStudyHoursPerDay(Number(e.target.value))}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Break Duration (minutes)</label>
            <Input type="number" min="5" max="60" value={breaks} onChange={(e) => setBreaks(Number(e.target.value))} />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Start Time</label>
            <Input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">End Time</label>
            <Input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Priority Type</label>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { value: "balanced", label: "Balanced" },
                { value: "subjects", label: "More Study" },
                { value: "breaks", label: "More Breaks" },
              ] as const
            ).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setPriority(option.value)}
                className={`p-3 rounded-lg border-2 transition-all ${
                  priority === option.value ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                }`}
              >
                <span className="text-sm font-medium">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        <Button type="submit" disabled={loading} className="w-full bg-primary text-primary-foreground">
          {loading ? "Generating Timetable..." : "Generate Timetable"}
        </Button>
      </form>
    </Card>
  )
}
