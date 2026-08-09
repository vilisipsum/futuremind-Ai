import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/config";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      parentName,
      phone,
      childName,
      childAge,
      locality,
      timing,
      selectedInterests,
    } = body;

    if (!parentName || !phone || !childName) {
      return NextResponse.json(
        { error: "Parent Name, Phone, and Student Name are required." },
        { status: 400 }
      );
    }

    const bookingId = `FM-${Date.now().toString(36).toUpperCase()}`;
    const timestamp = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    });

    const leadRecord = {
      bookingId,
      timestamp,
      recipient: SITE_CONFIG.adminEmail,
      parentName,
      phone,
      childName,
      childAge,
      locality,
      timing,
      selectedInterests: selectedInterests || [],
    };

    // 1. Dispatch Email via Resend API if API Key is configured in Vercel environment
    let emailDispatched = false;
    if (process.env.RESEND_API_KEY) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "FutureMinds AI <onboarding@resend.dev>",
            to: [SITE_CONFIG.adminEmail],
            subject: `🚀 New Booking #${bookingId} — ${childName} (${locality}, Agra)`,
            html: `
              <h2>New In-Home Discovery Class Reservation</h2>
              <p><strong>Booking ID:</strong> ${bookingId}</p>
              <p><strong>Timestamp:</strong> ${timestamp}</p>
              <hr />
              <p><strong>Parent Name:</strong> ${parentName}</p>
              <p><strong>Phone:</strong> ${phone}</p>
              <p><strong>Student Name:</strong> ${childName} (Age: ${childAge})</p>
              <p><strong>Locality:</strong> ${locality}</p>
              <p><strong>Preferred Timing:</strong> ${timing}</p>
              <p><strong>Interests:</strong> ${(selectedInterests || []).join(", ")}</p>
            `,
          }),
        });

        if (resendRes.ok) {
          emailDispatched = true;
          console.log(`[Resend] Successfully dispatched booking notification email to ${SITE_CONFIG.adminEmail}`);
        } else {
          const errText = await resendRes.text();
          console.warn(`[Resend API Error]: ${errText}`);
        }
      } catch (resendErr) {
        console.error("[Resend Dispatch Error]:", resendErr);
      }
    }

    // 2. Dispatch Webhook Notification if WEBHOOK_URL / DISCORD_WEBHOOK_URL is set
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL || process.env.BOOKING_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: `🚀 **New Discovery Class Booking!**\n**ID:** ${bookingId}\n**Parent:** ${parentName} (${phone})\n**Student:** ${childName} (Age: ${childAge})\n**Locality:** ${locality}\n**Timing:** ${timing}\n**Interests:** ${(selectedInterests || []).join(", ")}`,
          }),
        });
      } catch (whErr) {
        console.warn("[Webhook Dispatch Warning]:", whErr);
      }
    }

    // 3. Save lead record safely to local disk store (graceful fallback for Vercel read-only system)
    try {
      const dataDir = path.join(process.cwd(), "data");
      if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
      }
      const filePath = path.join(dataDir, "leads.json");
      let leads = [];
      if (fs.existsSync(filePath)) {
        try {
          const raw = fs.readFileSync(filePath, "utf-8");
          leads = JSON.parse(raw);
        } catch {
          leads = [];
        }
      }
      leads.unshift(leadRecord);
      fs.writeFileSync(filePath, JSON.stringify(leads, null, 2), "utf-8");
    } catch (err) {
      // Vercel serverless environment operates on read-only file system
      console.log("Serverless filesystem notice (leads logged via API & console):", err);
    }

    // Log to server output
    console.log(
      `\n========================================\n` +
      `🚀 NEW IN-HOME DISCOVERY CLASS BOOKING!\n` +
      `Target Admin Email: ${SITE_CONFIG.adminEmail}\n` +
      `Booking Ref: ${bookingId}\n` +
      `Parent: ${parentName} (${phone})\n` +
      `Student: ${childName} (Age: ${childAge})\n` +
      `Locality: ${locality} | Timing: ${timing}\n` +
      `Interests: ${(selectedInterests || []).join(", ")}\n` +
      `Email Dispatched: ${emailDispatched ? "YES" : "Logged (RESEND_API_KEY required for live SMTP)"}\n` +
      `========================================\n`
    );

    return NextResponse.json({
      success: true,
      bookingId,
      adminEmail: SITE_CONFIG.adminEmail,
      timestamp,
      emailDispatched,
      message: `Booking received! Details logged for ${SITE_CONFIG.adminEmail}.`,
    });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Failed to process booking request." },
      { status: 500 }
    );
  }
}
