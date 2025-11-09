"use client"

import { useAuth } from "@/lib/auth-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BookOpen, Calendar, Zap } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
        <p className="text-muted-foreground mt-2">
          Manage your study materials, create timetables, and get AI-powered summaries.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Subject Library Card */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-primary/10 rounded-lg">
              <BookOpen className="h-6 w-6 text-primary" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-2">Subject Library</h2>
          <p className="text-muted-foreground text-sm mb-4">Upload and organize your study materials by subject.</p>
          <Link href="/dashboard/library">
            <Button className="w-full" variant="default">
              Go to Library
            </Button>
          </Link>
        </Card>

        {/* AI Summarization Card */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-accent/10 rounded-lg">
              <Zap className="h-6 w-6 text-accent" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-2">AI Summaries</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Get concise summaries of your study materials powered by AI.
          </p>
          <Link href="/dashboard/library">
            <Button className="w-full bg-transparent" variant="outline">
              View Summaries
            </Button>
          </Link>
        </Card>

        {/* Timetable Card */}
        <Card className="p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <div className="p-3 bg-secondary/10 rounded-lg">
              <Calendar className="h-6 w-6 text-secondary" />
            </div>
          </div>
          <h2 className="text-xl font-bold mb-2">Study Timetable</h2>
          <p className="text-muted-foreground text-sm mb-4">
            Create a personalized study schedule based on your preferences.
          </p>
          <Link href="/dashboard/timetable">
            <Button className="w-full bg-transparent" variant="outline">
              Create Timetable
            </Button>
          </Link>
        </Card>
      </div>
    </div>
  )
}
