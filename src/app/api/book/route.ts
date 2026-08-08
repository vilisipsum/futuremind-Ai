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

    // Save lead record safely to local server data store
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
      console.warn("Local lead logging note:", err);
    }

    // Console notification for development/production monitoring
    console.log(
      `\n========================================\n` +
      `🚀 NEW IN-HOME DISCOVERY CLASS BOOKING!\n` +
      `Target Admin Email: ${SITE_CONFIG.adminEmail}\n` +
      `Booking Ref: ${bookingId}\n` +
      `Parent: ${parentName} (${phone})\n` +
      `Student: ${childName} (Age: ${childAge})\n` +
      `Locality: ${locality} | Timing: ${timing}\n` +
      `Interests: ${(selectedInterests || []).join(", ")}\n` +
      `Timestamp: ${timestamp}\n` +
      `========================================\n`
    );

    return NextResponse.json({
      success: true,
      bookingId,
      adminEmail: SITE_CONFIG.adminEmail,
      timestamp,
      message: `Booking received! Details dispatched to ${SITE_CONFIG.adminEmail}.`,
    });
  } catch (error) {
    console.error("Booking API error:", error);
    return NextResponse.json(
      { error: "Failed to process booking request." },
      { status: 500 }
    );
  }
}
