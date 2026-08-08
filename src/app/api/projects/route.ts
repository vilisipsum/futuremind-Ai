import { NextResponse } from "next/server";
import { SITE_CONFIG } from "@/lib/config";
import fs from "fs";
import path from "path";

function getProjectsFilePath() {
  const dataDir = path.join(process.cwd(), "data");
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  return path.join(dataDir, "projects.json");
}

export async function GET() {
  try {
    const filePath = getProjectsFilePath();
    if (!fs.existsSync(filePath)) {
      return NextResponse.json([]);
    }
    const raw = fs.readFileSync(filePath, "utf-8");
    const projects = JSON.parse(raw);
    return NextResponse.json(projects);
  } catch (error) {
    console.error("Failed to load projects:", error);
    return NextResponse.json({ error: "Failed to read projects" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      passcode,
      title,
      studentName,
      studentAge,
      locality,
      level,
      category,
      description,
      techStack,
      demoUrl,
      githubUrl,
      metrics,
    } = body;

    // Security Gate: Verify Instructor Passcode
    const validPasscode = process.env.INSTRUCTOR_PASSCODE || SITE_CONFIG.instructorPasscode;
    if (passcode !== validPasscode) {
      return NextResponse.json(
        { error: "Unauthorized: Invalid instructor passcode." },
        { status: 401 }
      );
    }

    if (!title || !studentName || !description) {
      return NextResponse.json(
        { error: "Title, Student Name, and Description are required." },
        { status: 400 }
      );
    }

    const filePath = getProjectsFilePath();
    let projects = [];
    if (fs.existsSync(filePath)) {
      try {
        const raw = fs.readFileSync(filePath, "utf-8");
        projects = JSON.parse(raw);
      } catch {
        projects = [];
      }
    }

    const accents = [
      "from-cyan-500 to-blue-600",
      "from-indigo-500 to-purple-600",
      "from-purple-500 to-pink-600",
      "from-emerald-500 to-teal-600",
      "from-amber-500 to-orange-600",
      "from-rose-500 to-red-600",
    ];
    const randomAccent = accents[Math.floor(Math.random() * accents.length)];

    const newProject = {
      id: `proj_${Date.now()}`,
      title: title.trim(),
      studentName: studentName.trim(),
      studentAge: studentAge ? String(studentAge).trim() : "12",
      locality: locality || "Agra",
      level: level || "Level 2: Python & Web Apps",
      category: category || "AI & Chatbots",
      description: description.trim(),
      techStack: Array.isArray(techStack)
        ? techStack
        : String(techStack || "")
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
      demoUrl: demoUrl ? demoUrl.trim() : "",
      githubUrl: githubUrl ? githubUrl.trim() : "",
      metrics: metrics ? metrics.trim() : "Shipped to Student Portfolio",
      accentColor: randomAccent,
      date: new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" }),
      featured: false,
    };

    // Prepend new project so it appears first in the showcase
    projects.unshift(newProject);
    fs.writeFileSync(filePath, JSON.stringify(projects, null, 2), "utf-8");

    return NextResponse.json({
      success: true,
      project: newProject,
      message: "Student project uploaded successfully!",
    });
  } catch (error) {
    console.error("Failed to save project:", error);
    return NextResponse.json(
      { error: "Failed to upload project." },
      { status: 500 }
    );
  }
}
