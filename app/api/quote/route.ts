import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  const webhookUrl = process.env.N8N_WEBHOOK_URL

  if (!webhookUrl) {
    return NextResponse.json(
      { error: "N8N_WEBHOOK_URL is not configured on the server" },
      { status: 500 }
    )
  }

  try {
    const body = await request.json()

    const normalizedBody = {
      fullName: body.fullName || body.name || "",
      phone: body.phone || body.phoneNumber || "",
      email: body.email || "",
      zipCode: body.zipCode || body.zip || "",
      serviceNeeded: body.serviceNeeded || body.service || "",
      urgencyLevel: body.urgencyLevel || body.urgency || "",
      problemDescription: body.problemDescription || body.description || body.notes || "",
      preferredContactMethod: body.preferredContactMethod || body.contactMethod || "",
      source: body.source || "Plumbing Website",
      leadType: body.leadType || "Quote Request",
      submittedAt: body.submittedAt || new Date().toISOString(),
    }

    const requiredFields = ["fullName", "phone", "zipCode"]

    for (const field of requiredFields) {
      if (!normalizedBody[field as keyof typeof normalizedBody]) {
        return NextResponse.json(
          {
            error: `Missing required field: ${field}`,
            receivedBody: body,
          },
          { status: 400 }
        )
      }
    }

    const n8nResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(normalizedBody),
    })

    if (!n8nResponse.ok) {
      const errorText = await n8nResponse.text()

      console.error(
        `n8n webhook responded with status ${n8nResponse.status}:`,
        errorText
      )

      return NextResponse.json(
        {
          error: "Failed to process quote request",
          n8nStatus: n8nResponse.status,
          n8nResponse: errorText,
        },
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