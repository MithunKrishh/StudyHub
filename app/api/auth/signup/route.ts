import { connectDB } from "@/lib/mongodb"
import bcrypt from "bcryptjs"
import { cookies } from "next/headers"

export async function POST(request: Request) {
  try {
    const { email, password, name } = await request.json()

    if (!email || !password || !name) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    const db = await connectDB()
    const usersCollection = db.collection("users")

    // Check if user already exists
    const existingUser = await usersCollection.findOne({ email })
    if (existingUser) {
      return Response.json({ error: "User already exists" }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const result = await usersCollection.insertOne({
      email,
      password: hashedPassword,
      name,
      createdAt: new Date(),
    })

    // Set auth cookie (in production, use httpOnly secure cookies)
    const userId = result.insertedId.toString()
    const cookieStore = await cookies()
    cookieStore.set("userId", userId, { maxAge: 7 * 24 * 60 * 60 })

    return Response.json({
      user: { id: userId, email, name },
    })
  } catch (error) {
    console.error("Signup error:", error)
    return Response.json({ error: "Signup failed" }, { status: 500 })
  }
}
