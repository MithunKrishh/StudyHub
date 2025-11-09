import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { connectDB } from "@/lib/mongodb"
import { cookies } from "next/headers"
import { ObjectId } from "mongodb"

export async function POST(request: Request) {
  try {
    const cookieStore = await cookies()
    const userId = cookieStore.get("userId")?.value

    if (!userId) {
      return Response.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { materialId, content } = await request.json()

    if (!materialId || !content) {
      return Response.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Limit content to avoid token limits
    const truncatedContent = content.substring(0, 8000)

    // Generate summary using AI SDK
    const { text: summary } = await generateText({
      model: openai("gpt-4o-mini"),
      prompt: `Please provide a concise and well-structured summary of the following study material. The summary should:
1. Capture the main points and key concepts
2. Be suitable for quick review and studying
3. Use bullet points or numbered lists where appropriate
4. Be approximately 200-400 words

Study Material:
${truncatedContent}`,
      temperature: 0.7,
      maxTokens: 500,
    })

    // Save summary to database
    const db = await connectDB()
    const result = await db.collection("summaries").insertOne({
      userId,
      materialId,
      summary,
      createdAt: new Date(),
    })

    // Update material to mark it has summary
    await db
      .collection("materials")
      .updateOne(
        { _id: new ObjectId(materialId) },
        { $set: { hasSummary: true, summaryId: result.insertedId.toString() } },
      )

    return Response.json({
      summary: {
        id: result.insertedId.toString(),
        text: summary,
      },
    })
  } catch (error) {
    console.error("Summarization error:", error)
    return Response.json({ error: "Failed to generate summary" }, { status: 500 })
  }
}
