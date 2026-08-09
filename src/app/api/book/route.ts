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

    const cleanPhone = phone.replace(/[^0-9]/g, "");
    const waUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      `Hello ${parentName}, this is FutureMinds AI regarding your Discovery Class booking #${bookingId} for ${childName}.`
    )}`;

    const interestsTags = (selectedInterests || [])
      .map(
        (interest: string) =>
          `<span style="display: inline-block; background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.3); color: #34d399; padding: 4px 10px; border-radius: 8px; font-size: 12px; margin: 2px 4px 2px 0; font-weight: 600;">${interest}</span>`
      )
      .join(" ");

    const richHtmlTemplate = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Booking Notification #${bookingId}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #04060d; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #f1f5f9;">
  <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #04060d; padding: 30px 10px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="max-width: 600px; background-color: #090e1a; border: 1px solid rgba(255,255,255,0.12); border-radius: 24px; overflow: hidden; box-shadow: 0 20px 50px rgba(0,0,0,0.6);">
          
          <!-- Header Banner -->
          <tr>
            <td style="background: linear-gradient(135deg, #090e1a 0%, #1e1b4b 50%, #0c4a6e 100%); padding: 36px 30px; text-align: center; border-bottom: 1px solid rgba(255,255,255,0.1);">
              <div style="display: inline-block; padding: 6px 16px; border-radius: 50px; background: rgba(56, 189, 248, 0.15); border: 1px solid rgba(56, 189, 248, 0.3); color: #38bdf8; font-size: 11px; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; margin-bottom: 12px;">
                ⚡ FutureMinds AI · Agra Mentorship
              </div>
              <h1 style="margin: 0; font-size: 24px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
                New Discovery Class Booking!
              </h1>
              <p style="margin: 6px 0 0 0; font-size: 13px; color: #94a3b8;">
                Ref ID: <span style="font-family: monospace; color: #a5b4fc; font-weight: bold;">${bookingId}</span> · ${timestamp}
              </p>
            </td>
          </tr>

          <!-- Main Details Body -->
          <tr>
            <td style="padding: 30px;">
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 18px; padding: 20px; margin-bottom: 24px;">
                <tr>
                  <td style="padding-bottom: 14px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px;">Parent / Contact</div>
                    <div style="font-size: 17px; font-weight: 700; color: #ffffff; margin-top: 2px;">${parentName}</div>
                    <div style="font-size: 14px; color: #38bdf8; font-family: monospace; margin-top: 2px;">📱 ${phone}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.06); padding-bottom: 14px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px;">Student Profile</div>
                    <div style="font-size: 17px; font-weight: 700; color: #ffffff; margin-top: 2px;">${childName} <span style="font-size: 13px; font-weight: normal; color: #cbd5e1;">(Age: ${childAge} years)</span></div>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.06); padding-bottom: 14px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px;">Location &amp; Preferred Time</div>
                    <div style="font-size: 15px; font-weight: 600; color: #e2e8f0; margin-top: 2px;">📍 ${locality}, Agra</div>
                    <div style="font-size: 13px; color: #a5b4fc; margin-top: 2px;">⏰ ${timing}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.06);">
                    <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px; margin-bottom: 6px;">Selected Focus Areas</div>
                    <div>${interestsTags || '<span style="color:#94a3b8; font-size:13px;">General AI Mentorship</span>'}</div>
                  </td>
                </tr>
              </table>

              <!-- Direct WhatsApp Button -->
              <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="center">
                    <a href="${waUrl}" target="_blank" style="display: inline-block; padding: 15px 30px; background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; font-size: 14px; font-weight: bold; text-decoration: none; border-radius: 14px; box-shadow: 0 4px 16px rgba(16, 185, 129, 0.4);">
                      💬 Open Direct WhatsApp Chat with ${parentName}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #04060d; padding: 20px; text-align: center; border-top: 1px solid rgba(255,255,255,0.06); font-size: 11px; color: #64748b;">
              FutureMinds AI · Private In-Home Technology Mentorship<br />
              Agra, Uttar Pradesh, India
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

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
            html: richHtmlTemplate,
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
    } catch {
      // Vercel serverless environment is read-only
    }

    console.log(`\n========================================`);
    console.log(`🚀 NEW IN-HOME DISCOVERY CLASS BOOKING!`);
    console.log(`Booking Ref: ${bookingId}`);
    console.log(`Parent: ${parentName} (${phone})`);
    console.log(`Student: ${childName} (Age: ${childAge})`);
    console.log(`Locality: ${locality} | Timing: ${timing}`);
    console.log(`Interests: ${(selectedInterests || []).join(", ")}`);
    console.log(`Email Dispatched: ${emailDispatched ? "YES (Resend)" : "Logged (RESEND_API_KEY required for live SMTP)"}`);
    console.log(`========================================\n`);

    return NextResponse.json({
      success: true,
      bookingId,
      timestamp,
      emailDispatched,
      message: `Booking received! Reference ID ${bookingId}.`,
    });
  } catch (error: unknown) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again or contact us via WhatsApp." },
      { status: 500 }
    );
  }
}
