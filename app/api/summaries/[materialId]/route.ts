import { connectDB } from "@/lib/mongodb"
import { cookies } from "next/headers"
import { ObjectId } from "mongodb"

export async function GET(request: Request, { params }: { params: { materialId: string } }) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const db = await connectDB()

    // Verify material belongs to user
    const material = await db.collection("materials").findOne({
      _id: new ObjectId(params.materialId),
      userId,
    })

    if (!material) {
      return Response.json({ error: "Material not found" }, { status: 404 })
    }

    // Get summary
    const summary = await db.collection("summaries").findOne({
      materialId: params.materialId,
      userId,
    })

    return Response.json({ summary: summary || null })
  } catch (error) {
    console.error("Get summary error:", error)
    return Response.json({ error: "Failed to fetch summary" }, { status: 500 })
  }
}
