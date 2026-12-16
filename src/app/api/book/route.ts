import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/config";
import { randomUUID } from "node:crypto";

function cleanText(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[c]!);
}

export async function POST(request: Request) {
  const body: Record<string, unknown> | null = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid booking request." }, { status: 400 });
  }

  const parentName = cleanText(body.parentName, 100);
  const phone = cleanText(body.phone, 32);
  const phoneDigits = phone.replace(/[^0-9]/g, "");
  const childName = cleanText(body.childName, 100);
  const childAge = cleanText(body.childAge, 16);
  const mode = body.mode ?? "home";
  if (mode !== "home" && mode !== "online" && mode !== "callback") {
    return NextResponse.json({ error: "Please choose a class format." }, { status: 400 });
  }
  const locality = cleanText(body.locality, 100);
  const city = cleanText(body.city, 100);
  if (mode === "online" && !city) {
    return NextResponse.json({ error: "Please enter your city for the online class enquiry." }, { status: 400 });
  }
  const location = mode === "online" ? city : locality ? locality + ", Agra" : "Agra";
  const modeLabel = mode === "online" ? "Live online" : mode === "callback" ? "Callback" : "In-home, Agra";
  const attribution = body.attribution && typeof body.attribution === "object" ? body.attribution as Record<string, unknown> : {};
  const sourceTags = ["utm_source", "utm_medium", "utm_campaign"].flatMap((key) => {
    const value = attribution[key];
    return typeof value === "string" && /^[A-Za-z0-9_-]{1,60}$/.test(value) ? [key + "=" + value] : [];
  }).join(" / ");
  const timing = cleanText(body.timing, 100);
  const selectedInterests = Array.isArray(body.selectedInterests)
    ? body.selectedInterests.slice(0, 12).map((value) => cleanText(value, 100)).filter(Boolean)
    : [];
  if (!parentName || !childName || !/^\+?[0-9 ()-]+$/.test(phone) || !/^\d{10,15}$/.test(phoneDigits)) {
    return NextResponse.json(
      { error: "Please check the names and enter a valid phone number." },
      { status: 400 }
    );
  }

  const submittedId = body.requestId;
  if (submittedId !== undefined && (typeof submittedId !== "string" ||
      !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submittedId))) {
    return NextResponse.json({ error: "Invalid booking request reference." }, { status: 400 });
  }
  const requestId = typeof submittedId === "string" ? submittedId.toLowerCase() : randomUUID();
  const bookingId = "FM-" + requestId.replace(/-/g, "").slice(0, 16).toUpperCase();
  const timestamp = new Date().toISOString();
  const contactNumber = phoneDigits.length === 10 ? "91" + phoneDigits : phoneDigits;

  try {
    const waUrl = `https://wa.me/${contactNumber}?text=${encodeURIComponent("Hello " + parentName + ", this is FutureMinds AI about your " + modeLabel.toLowerCase() + " request " + bookingId + ".")}`;

    const interestsTags = (selectedInterests || [])
      .map(
        (interest: string) =>
          `<span style="display: inline-block; background: rgba(52, 211, 153, 0.12); border: 1px solid rgba(52, 211, 153, 0.3); color: #34d399; padding: 4px 10px; border-radius: 8px; font-size: 12px; margin: 2px 4px 2px 0; font-weight: 600;">${escapeHtml(interest)}</span>`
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
                Ref ID: <span style="font-family: monospace; color: #a5b4fc; font-weight: bold;">${bookingId}</span>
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
                    <div style="font-size: 17px; font-weight: 700; color: #ffffff; margin-top: 2px;">${escapeHtml(parentName)}</div>
                    <div style="font-size: 14px; color: #38bdf8; font-family: monospace; margin-top: 2px;">📱 ${escapeHtml(phone)}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.06); padding-bottom: 14px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px;">Student Profile</div>
                    <div style="font-size: 17px; font-weight: 700; color: #ffffff; margin-top: 2px;">${escapeHtml(childName)} <span style="font-size: 13px; font-weight: normal; color: #cbd5e1;">(Age: ${escapeHtml(childAge)} years)</span></div>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top: 14px; border-top: 1px solid rgba(255,255,255,0.06); padding-bottom: 14px;">
                    <div style="font-size: 11px; text-transform: uppercase; color: #64748b; font-weight: bold; letter-spacing: 0.5px;">Location &amp; Preferred Time</div>
                    <div style="font-size: 15px; font-weight: 600; color: #e2e8f0; margin-top: 2px;">📍 ${escapeHtml(location)} · ${modeLabel}</div>
                    <div style="font-size: 13px; color: #a5b4fc; margin-top: 2px;">⏰ ${escapeHtml(timing)}</div>
                    ${sourceTags ? '<div style="font-size:12px;color:#94a3b8">Source: ' + escapeHtml(sourceTags) + '</div>' : ''}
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
                      💬 Open Direct WhatsApp Chat with ${escapeHtml(parentName)}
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

    // A receipt means a configured destination accepted the request.
    // Never fall back to the read-only filesystem, browser storage, or logs.
    const notifyByEmail = async () => {
      const key = process.env.RESEND_API_KEY;
      if (!key) return false;
      try {
        const response = await fetch("https://api.resend.com/emails", {
          method: "POST",
          cache: "no-store",
          signal: AbortSignal.timeout(7000),
          headers: {
            Authorization: "Bearer " + key,
            "Content-Type": "application/json",
            "Idempotency-Key": "futureminds-booking/" + requestId,
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM_EMAIL || "FutureMinds AI <onboarding@resend.dev>",
            to: [SITE_CONFIG.adminEmail],
            subject: (mode === "online" ? "New FutureMinds AI online enquiry #" : "New FutureMinds AI request #") + bookingId,
            html: richHtmlTemplate,
          }),
        });
        if (!response.ok) {
          console.warn("[booking] email provider rejected request", { status: response.status });
          return false;
        }
        const acceptance = await response.json();
        return typeof acceptance?.id === "string" && acceptance.id.length > 0;
      } catch {
        console.warn("[booking] email provider request did not complete");
        return false;
      }
    };

    const notifyByWebhook = async () => {
      const url = process.env.DISCORD_WEBHOOK_URL || process.env.BOOKING_WEBHOOK_URL;
      if (!url) return false;
      try {
        const response = await fetch(url, {
          method: "POST",
          cache: "no-store",
          signal: AbortSignal.timeout(7000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: [
              "New FutureMinds AI request #" + bookingId,
              "Parent: " + parentName + " (" + phone + ")",
              "Student: " + childName + " (age " + childAge + ")",
              "Location: " + location + " | Format: " + modeLabel + " | Preferred time: " + timing,
              ...(sourceTags ? ["Source: " + sourceTags] : []),
              "Focus: " + selectedInterests.join(", "),
            ].join("\n").slice(0, 2000),
            allowed_mentions: { parse: [] },
          }),
        });
        if (!response.ok) console.warn("[booking] webhook rejected request", { status: response.status });
        return response.ok;
      } catch {
        console.warn("[booking] webhook request did not complete");
        return false;
      }
    };

    const [emailAccepted, webhookAccepted] = await Promise.all([notifyByEmail(), notifyByWebhook()]);
    if (!emailAccepted && !webhookAccepted) {
      return NextResponse.json(
        { error: "We couldn’t confirm your request. Please try again or contact us on WhatsApp." },
        { status: 503 },
      );
    }
    return NextResponse.json({ success: true, bookingId, timestamp });
  } catch {
    console.error("[booking] unexpected request processing failure");
    return NextResponse.json(
      { error: "We couldn’t confirm your request. Please try again or contact us on WhatsApp." },
      { status: 500 },
    );
  }
}
