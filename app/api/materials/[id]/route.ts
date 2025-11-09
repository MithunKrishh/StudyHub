import { connectDB } from "@/lib/mongodb"
import { cookies } from "next/headers"
import { ObjectId } from "mongodb"

export async function GET(request: Request, { params }: { params: { id: string } }) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await connectDB()
    const material = await db.collection("materials").findOne({
      _id: new ObjectId(params.id),
      userId,
    })

    if (!material) {
      return Response.json({ error: "Material not found" }, { status: 404 })
    }

    return Response.json({ material })
  } catch (error) {
    console.error("Get material error:", error)
    return Response.json({ error: "Failed to fetch material" }, { status: 500 })
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await connectDB()
    const material = await db.collection("materials").findOne({
      _id: new ObjectId(params.id),
      userId,
    })

    if (!material) {
      return Response.json({ error: "Material not found" }, { status: 404 })
    }

    await db.collection("materials").deleteOne({
      _id: new ObjectId(params.id),
    })

    // Update material count
    await db
      .collection("subjects")
      .updateOne({ _id: new ObjectId(material.subjectId) }, { $inc: { materialCount: -1 } })

    return Response.json({ success: true })
  } catch (error) {
    console.error("Delete material error:", error)
    return Response.json({ error: "Failed to delete material" }, { status: 500 })
  }
}
