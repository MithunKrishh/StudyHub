import { connectDB } from "@/lib/mongodb"
import { cookies } from "next/headers"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await connectDB()
    const timetable = await db.collection("timetables").findOne({ userId }, { sort: { createdAt: -1 } })

    return Response.json({ timetable })
  } catch (error) {
    console.error("Get timetable error:", error)
    return Response.json({ error: "Failed to fetch timetable" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { subjects, studyHoursPerDay, startTime, endTime, breaks, priority } = await request.json()

    if (!subjects || !studyHoursPerDay || !startTime || !endTime) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Generate timetable schedule
    const schedule = generateTimetable({
      subjects,
      studyHoursPerDay,
      startTime,
      endTime,
      breaks: breaks || 15,
      priority: priority || "balanced",
    })

    const db = await connectDB()

    // Delete old timetable if exists
    await db.collection("timetables").deleteMany({ userId })

    // Create new timetable
    const result = await db.collection("timetables").insertOne({
      userId,
      subjects,
      studyHoursPerDay,
      startTime,
      endTime,
      breaks,
      priority,
      schedule,
      createdAt: new Date(),
    })

    return Response.json({
      timetable: {
        id: result.insertedId.toString(),
        schedule,
      },
    })
  } catch (error) {
    console.error("Create timetable error:", error)
    return Response.json({ error: "Failed to create timetable" }, { status: 500 })
  }
}

interface TimetableConfig {
  subjects: string[]
  studyHoursPerDay: number
  startTime: string
  endTime: string
  breaks: number
  priority: "balanced" | "subjects" | "breaks"
}

interface ScheduleBlock {
  subject: string
  startTime: string
  endTime: string
  duration: number
  type: "study" | "break"
}

function generateTimetable(config: TimetableConfig): ScheduleBlock[] {
  const { subjects, studyHoursPerDay, startTime, endTime, breaks: breakDuration, priority } = config

  const schedule: ScheduleBlock[] = []

  // Parse times
  const [startHour, startMin] = startTime.split(":").map(Number)
  const [endHour, endMin] = endTime.split(":").map(Number)

  let currentDate = new Date()
  currentDate.setHours(startHour, startMin, 0)

  const endDate = new Date()
  endDate.setHours(endHour, endMin, 0)

  const totalMinutes = studyHoursPerDay * 60
  let minutesAllocated = 0
  let subjectIndex = 0

  while (minutesAllocated < totalMinutes) {
    // Allocate study session
    const subjectSessionLength = priority === "subjects" ? Math.ceil(totalMinutes / subjects.length) : 45

    const actualSessionLength = Math.min(subjectSessionLength, totalMinutes - minutesAllocated)

    const subject = subjects[subjectIndex % subjects.length]
    const endTime = new Date(currentDate.getTime() + actualSessionLength * 60000)

    schedule.push({
      subject,
      startTime: formatTime(currentDate),
      endTime: formatTime(endTime),
      duration: actualSessionLength,
      type: "study",
    })

    minutesAllocated += actualSessionLength
    currentDate = new Date(endTime.getTime() + breakDuration * 60000)

    // Add break
    if (minutesAllocated < totalMinutes) {
      const breakEndTime = new Date(currentDate.getTime() + breakDuration * 60000)
      schedule.push({
        subject: "Break",
        startTime: formatTime(endTime),
        endTime: formatTime(breakEndTime),
        duration: breakDuration,
        type: "break",
      })
    }

    subjectIndex++
  }

  return schedule
}

function formatTime(date: Date): string {
  const hours = date.getHours().toString().padStart(2, "0")
  const minutes = date.getMinutes().toString().padStart(2, "0")
  return `${hours}:${minutes}`
}
