import { connectDB } from "@/lib/mongodb"
import { cookies } from "next/headers"
import { ObjectId } from "mongodb"

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const subjectId = searchParams.get("subjectId")

    const db = await connectDB()
    const query: any = { userId }
    if (subjectId) {
      query.subjectId = subjectId
    }

    const materials = await db.collection("materials").find(query).sort({ createdAt: -1 }).toArray()

    return Response.json({ materials })
  } catch (error) {
    console.error("Get materials error:", error)
    return Response.json({ error: "Failed to fetch materials" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const subjectId = formData.get("subjectId") as string
    const title = formData.get("title") as string

    if (!file || !subjectId || !title) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    // In production, you'd upload to cloud storage (AWS S3, Vercel Blob, etc.)
    // For now, we'll store file content as base64
    const buffer = await file.arrayBuffer()
    const base64 = Buffer.from(buffer).toString("base64")

    const db = await connectDB()
    const result = await db.collection("materials").insertOne({
      userId,
      subjectId,
      title,
      fileName: file.name,
      fileType: file.type,
      fileSize: file.size,
      content: base64,
      createdAt: new Date(),
      hasSummary: false,
    })

    // Update material count in subject
    await db.collection("subjects").updateOne({ _id: new ObjectId(subjectId) }, { $inc: { materialCount: 1 } })

    return Response.json({
      material: {
        id: result.insertedId.toString(),
        title,
        fileName: file.name,
      },
    })
  } catch (error) {
    console.error("Upload material error:", error)
    return Response.json({ error: "Failed to upload material" }, { status: 500 })
  }
}
