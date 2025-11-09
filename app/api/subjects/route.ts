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
    const subjects = await db.collection("subjects").find({ userId }).toArray()

    return Response.json({ subjects })
  } catch (error) {
    console.error("Get subjects error:", error)
    return Response.json({ error: "Failed to fetch subjects" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { name, color } = await request.json()

    if (!name) {
      return Response.json({ error: "Subject name is required" }, { status: 400 })
    }

    const db = await connectDB()
    const result = await db.collection("subjects").insertOne({
      userId,
      name,
      color: color || "#5b21b6",
      createdAt: new Date(),
      materialCount: 0,
    })

    return Response.json({
      subject: { id: result.insertedId.toString(), name, color },
    })
  } catch (error) {
    console.error("Create subject error:", error)
    return Response.json({ error: "Failed to create subject" }, { status: 500 })
  }
}
