import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { SITE_CONFIG } from "@/lib/config";
import { ORGANIZATION_ID } from "@/lib/jsonld";
import { course, lessons } from "../../../public/codelabs-assets/course.mjs";
import { tracks } from "../../../public/codelabs-assets/tracks.mjs";

export const dynamic = "force-static";

const CSS_FILES = ["fresh.css", "academy.css", "pilot.css", "release.css"] as const;

const AUDIENCE_BADGES: Record<string, string> = {
  kids: "Kids",
  teens: "Teens",
  adults: "Adults",
  beginner: "First-time coders",
};

interface CourseSummary {
  slug: string;
  mark: string;
  theme: string;
  audiences: string[];
  level: string;
  topic: string;
  title: string;
  desc: string;
  lessonCount: number;
  href: string;
}

function escapeHtml(value: string): string {
  return String(value).replace(/[&<>"']/g, (char) => {
    switch (char) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return char;
    }
  });
}

function formatAudiences(audiences: string[]): string {
  return audiences
    .filter((item) => item !== "beginner")
    .map((item) => AUDIENCE_BADGES[item] ?? item)
    .join(" · ");
}

function loadCombinedCss(): { css: string; sha256: string } {
  const assetsDir = path.join(process.cwd(), "public", "codelabs-assets");
  const parts = CSS_FILES.map((file) => readFileSync(path.join(assetsDir, file), "utf8").trim());
  parts.push(".unit h3{font-size:1.3rem;line-height:1.18;margin:4px 0 8px}");
  const css = parts.join("\n");
  const sha256 = createHash("sha256").update(css, "utf8").digest("base64");
  return { css, sha256 };
}

export function GET() {
  const canonical = new URL("/codelabs", SITE_CONFIG.siteUrl).href;
  const logoUrl = new URL("/logo.png", SITE_CONFIG.siteUrl).href;
  const pageTitle = "CodeLabs | Interactive Coding Courses | FutureMinds AI";
  const pageDescription =
    "Learn by building. Try 28 browser coding lessons in JavaScript, pixel art, games, HTML and CSS, and everyday automation. No account needed.";

  const totalLessons = lessons.length + tracks.reduce((sum, track) => sum + track.lessons.length, 0);

  const catalogCourses: CourseSummary[] = [
    {
      slug: "first",
      mark: ">_",
      theme: "lilac",
      audiences: ["kids", "teens", "adults", "beginner"],
      level: "Start from zero",
      topic: "Coding foundations · JavaScript",
      title: "First Lines",
      desc: "Start with a single line. Work your way to a chatbot you’ve written yourself.",
      lessonCount: lessons.length,
      href: "#course",
    },
    ...tracks.map((track) => ({
      slug: track.slug,
      mark: track.mark,
      theme: track.theme,
      audiences: track.audiences,
      level: track.level,
      topic: track.topic,
      title: track.title,
      desc: track.desc,
      lessonCount: track.lessons.length,
      href: `#track-${track.slug}`,
    })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": ORGANIZATION_ID,
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.siteUrl,
        logo: logoUrl,
      },
      {
        "@type": "ItemList",
        "@id": `${canonical}#course-catalog`,
        name: "FutureMinds CodeLabs — Free Browser Coding Courses",
        description: `${catalogCourses.length} free browser coding courses with ${totalLessons} interactive lessons in JavaScript, pixel art, games, HTML & CSS, and automation.`,
        url: canonical,
        numberOfItems: catalogCourses.length,
        itemListElement: catalogCourses.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Course",
            "@id": `${canonical}#course-${item.slug}`,
            name: item.title,
            description: item.desc,
            url: `${canonical}${item.href}`,
            provider: { "@id": ORGANIZATION_ID },
            isAccessibleForFree: true,
            inLanguage: "en",
            educationalLevel: item.level,
            teaches: item.topic,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "INR",
              category: "Free",
            },
            hasCourseInstance: {
              "@type": "CourseInstance",
              courseMode: "online",
              courseWorkload: "PT1H",
            },
          },
        })),
      },
    ],
  };

  const courseCardsHtml = catalogCourses
    .map(
      (item) =>
        `<article class="track-card ${escapeHtml(item.theme)}">` +
        `<div class="track-top"><div class="track-mark" aria-hidden="true">${escapeHtml(item.mark)}</div><span>${item.lessonCount} lessons</span></div>` +
        `<p class="track-topic">${escapeHtml(item.topic)}</p>` +
        `<h3>${escapeHtml(item.title)}</h3>` +
        `<p class="track-desc">${escapeHtml(item.desc)}</p>` +
        `<p class="track-level">${escapeHtml(formatAudiences(item.audiences))} · ${escapeHtml(item.level)}</p>` +
        `<div class="track-action"><a class="secondary" href="${escapeHtml(item.href)}" aria-label="Open ${escapeHtml(item.title)}">Open course</a></div>` +
        `</article>`
    )
    .join("");

  const firstLinesUnitsHtml = course
    .map((unit, unitIndex) => {
      const unitLessonsHtml = unit.lessons
        .map((lesson, lessonIndex) => {
          const lessonNumber = unitIndex * 4 + lessonIndex + 1;
          const padded = String(lessonNumber).padStart(2, "0");
          return (
            `<li><a href="#lesson-${lessonNumber}">` +
            `<span class="lesson-num">${padded}</span>` +
            `<strong>${escapeHtml(lesson.title)}</strong>` +
            `<span class="status">${escapeHtml(lesson.concept)}</span>` +
            `</a></li>`
          );
        })
        .join("");

      return (
        `<section class="unit" aria-labelledby="unit-first-${unitIndex + 1}">` +
        `<div><p class="eyebrow">FIRST LINES · PART ${unitIndex + 1}</p>` +
        `<h3 id="unit-first-${unitIndex + 1}">${escapeHtml(unit.title)}</h3>` +
        `<p>${escapeHtml(unit.subtitle)}</p></div>` +
        `<ol>${unitLessonsHtml}</ol>` +
        `</section>`
      );
    })
    .join("");

  const projectTracksHtml = tracks
    .map((track) => {
      const trackLessonsHtml = track.lessons
        .map((lesson, index) => {
          const padded = String(index + 1).padStart(2, "0");
          return (
            `<li><a href="#project-${escapeHtml(track.slug)}-${index + 1}">` +
            `<span class="lesson-num">${padded}</span>` +
            `<strong>${escapeHtml(lesson.title)}</strong>` +
            `<span class="status">Practice</span>` +
            `</a></li>`
          );
        })
        .join("");

      return (
        `<section class="unit" aria-labelledby="unit-${escapeHtml(track.slug)}">` +
        `<div><p class="eyebrow">${escapeHtml(track.topic)}</p>` +
        `<h3 id="unit-${escapeHtml(track.slug)}">${escapeHtml(track.title)}</h3>` +
        `<p>${escapeHtml(track.desc)} Project: ${escapeHtml(track.project)}</p></div>` +
        `<ol>${trackLessonsHtml}</ol>` +
        `</section>`
      );
    })
    .join("");

  const { css, sha256 } = loadCombinedCss();
  const serializedJsonLd = JSON.stringify(jsonLd).replace(/</g, "\\u003c");

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#211940">
<title>${escapeHtml(pageTitle)}</title>
<meta name="description" content="${escapeHtml(pageDescription)}">
<link rel="canonical" href="${escapeHtml(canonical)}">
<link rel="icon" href="/icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${escapeHtml(SITE_CONFIG.name)}">
<meta property="og:locale" content="en_IN">
<meta property="og:title" content="${escapeHtml(pageTitle)}">
<meta property="og:description" content="${escapeHtml(pageDescription)}">
<meta property="og:url" content="${escapeHtml(canonical)}">
<meta property="og:image" content="${escapeHtml(logoUrl)}">
<meta property="og:image:alt" content="FutureMinds AI CodeLabs">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${escapeHtml(pageTitle)}">
<meta name="twitter:description" content="${escapeHtml(pageDescription)}">
<meta name="twitter:image" content="${escapeHtml(logoUrl)}">
<meta name="twitter:creator" content="@FutureMindsAI">
<script type="application/ld+json">${serializedJsonLd}</script>
<style>${css}</style>
</head>
<body>
<a class="skip" href="#view">Skip to content</a>
<header class="mast"><div class="shell mast-inner">
<a class="brand" href="/codelabs#library"><span class="brand-icon" aria-hidden="true">&gt;_</span><span>FutureMinds <b>CodeLabs</b></span></a>
<nav aria-label="Main"><a href="#library">Courses</a><a href="#course">First Lines</a><a href="#progress">Progress</a><a href="/">Main website</a></nav>
</div></header>
<main class="shell" id="view" tabindex="-1">
<section class="academy-hero"><div><p class="eyebrow">FUTUREMINDS CODELABS</p><h1>Learn coding by building.</h1><p>${totalLessons} short browser lessons across ${catalogCourses.length} free courses. Start with one line of JavaScript, draw pixel art, code a rover game, build a web page, or automate everyday tasks.</p><a class="primary" href="#lesson-1">New to coding? Start with one line</a></div><svg viewBox="0 0 340 206" class="hero-art" aria-hidden="true"><rect x="17" y="26" width="306" height="162" rx="19" fill="#211940"/><path d="M18 64h305" stroke="#67558e"/><circle cx="38" cy="46" r="4" fill="#f69a8b"/><circle cx="54" cy="46" r="4" fill="#ffdb7c"/><circle cx="70" cy="46" r="4" fill="#99e3bf"/><path d="m52 106 29 17-29 17m42 1h34" fill="none" stroke="#c8b5ff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><g fill="#98e4bf"><rect x="209" y="84" width="25" height="25" rx="5"/><rect x="236" y="111" width="25" height="25" rx="5"/><rect x="182" y="111" width="25" height="25" rx="5"/><rect x="209" y="138" width="25" height="25" rx="5"/><rect x="209" y="111" width="25" height="25" rx="5" fill="#f8dd82"/></g></svg></section>
<section class="library" aria-labelledby="library-title"><div class="lib-heading"><div><p class="eyebrow">ALL BUILDS · ${catalogCourses.length} COURSES</p><h2 id="library-title">Pick your course</h2></div></div><div class="track-grid">${courseCardsHtml}</div></section>
<section class="library" aria-labelledby="curriculum-index-title"><div class="lib-heading"><div><p class="eyebrow">COMPLETE CURRICULUM · ${totalLessons} LESSONS</p><h2 id="curriculum-index-title">All courses &amp; lessons</h2></div></div>${firstLinesUnitsHtml}${projectTracksHtml}</section>
<noscript><section class="progress-card more-progress"><p><strong>Enable JavaScript to run code in the interactive browser editor.</strong> You can browse all ${catalogCourses.length} courses and ${totalLessons} lessons above, or explore <a href="/online-coding-classes-for-kids">live online coding classes</a> with a FutureMinds AI mentor.</p></section></noscript>
</main>
<footer class="shell foot">FutureMinds AI <span>·</span> Practice without an account. Drafts stay in this tab; progress stays in this browser. <a href="/privacy">Privacy</a> <span>·</span> <a href="/child-safety">Child safety</a></footer>
<script type="module" src="/codelabs-assets/fresh.mjs?v=codelabs-1"></script>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": `default-src 'none'; script-src 'self'; style-src 'self' 'sha256-${sha256}'; img-src 'self' data:; worker-src 'self'; connect-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; frame-ancestors 'none'`,
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    },
  });
}
