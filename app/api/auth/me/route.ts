import { connectDB } from "@/lib/mongodb"
import { cookies } from "next/headers"
import { ObjectId } from "mongodb"

export async function GET() {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Not authenticated" }, { status: 401 })
    }

    const db = await connectDB()
    const user = await db.collection("users").findOne({ _id: new ObjectId(userId) })

    if (!user) {
      return Response.json({ error: "User not found" }, { status: 404 })
    }

    return Response.json({
      user: {
        id: user._id.toString(),
        email: user.email,
        name: user.name,
      },
    })
  } catch (error) {
    console.error("Auth check error:", error)
    return Response.json({ error: "Auth check failed" }, { status: 500 })
  }
}
