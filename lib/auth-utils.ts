import { cookies } from "next/headers"
import { ObjectId } from "mongodb"
import { connectDB } from "./mongodb"

export async function getCurrentUserId(): Promise<string | null> {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value
    return userId || null
  } catch {
    return null
  }
}

export async function getCurrentUser() {
  try {
    const userId = await getCurrentUserId()
    if (!userId) return null

    const db = await connectDB()
    const user = await db.collection("users").findOne({
      _id: new ObjectId(userId),
    })

    if (!user) return null

    return {
      id: user._id.toString(),
      email: user.email,
      name: user.name,
    }
  } catch {
    return null
  }
}

export async function requireAuth() {
  const user = await getCurrentUser()
  if (!user) {
    throw new Error("Unauthorized")
  }
  return user
}
