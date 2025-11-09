import { MongoClient, type Db } from "mongodb"

let client: MongoClient | null = null
let db: Db | null = null

export async function connectDB(): Promise<Db> {
  if (db) return db

  try {
    const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/studyhub"
    client = new MongoClient(uri)
    await client.connect()
    db = client.db("studyhub")
    return db
  } catch (error) {
    console.error("MongoDB connection error:", error)
    throw error
  }
}

export async function getDB(): Promise<Db> {
  if (db) return db
  return connectDB()
}

// Create collections and indexes
export async function initializeDB() {
  const db = await getDB()

  try {
    // Create users collection if not exists
    const collections = await db.listCollections().toArray()
    const collectionNames = collections.map((c) => c.name)

    if (!collectionNames.includes("users")) {
      await db.createCollection("users")
      await db.collection("users").createIndex({ email: 1 }, { unique: true })
    }

    if (!collectionNames.includes("subjects")) {
      await db.createCollection("subjects")
      await db.collection("subjects").createIndex({ userId: 1 })
    }

    if (!collectionNames.includes("materials")) {
      await db.createCollection("materials")
      await db.collection("materials").createIndex({ userId: 1, subjectId: 1 })
    }

    if (!collectionNames.includes("summaries")) {
      await db.createCollection("summaries")
      await db.collection("summaries").createIndex({ userId: 1, materialId: 1 })
    }

    if (!collectionNames.includes("timetables")) {
      await db.createCollection("timetables")
      await db.collection("timetables").createIndex({ userId: 1 })
    }
  } catch (error) {
    console.error("DB initialization error:", error)
  }
}
