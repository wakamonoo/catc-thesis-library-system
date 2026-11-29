import clientPromise from "@/lib/mongodb/config.js";

let featuredTheses = [];
let featuredDate = null;

export async function GET(request) {
  try {
    const today = new Date().toLocaleDateString("en-CA", {
      timeZone: "Asia/Manila",
    });

    if (featuredDate !== today) {
      const client = await clientPromise;
      const mongodb = process.env.MONGODB;
      const db = client.db(mongodb);

      featuredTheses = await db
        .collection("theses")
        .aggregate([
          { $sample: { size: 3 } },
          { $project: { "document.pages": 0 } },
        ])
        .toArray();

      featuredDate = today;
    }

    return Response.json({
      success: true,
      result: featuredTheses,
    });
  } catch (err) {
    console.error("Failed to fetch featured theses:", err);

    return Response.json(
      {
        success: false,
        message: "Failed to fetch featured theses.",
      },
      { status: 500 },
    );
  }
}
