import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  // Check if webhook URL is configured
  const webhookUrl = process.env.N8N_WEBHOOK_URL

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "N8N_WEBHOOK_URL is not configured on the server" },
      { status: 500 }
    )
  }

  try {
    // Parse the incoming request body
    const body = await request.json()

    // Validate required fields
    const requiredFields = ["fullName", "phone", "zipCode"]
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        )
      }
    }

    // Forward to n8n webhook
    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })

    if (!n8nResponse.ok) {
      console.error(
        `n8n webhook responded with status ${n8nResponse.status}:`,
        await n8nResponse.text()
      )
      return NextResponse.json(
        { error: "Failed to process quote request" },
        { status: 500 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error processing quote request:", error)
    return NextResponse.json(
      { error: "Failed to process quote request" },
      { status: 500 }
    )
  }
}
