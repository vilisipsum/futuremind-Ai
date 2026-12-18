import { SITE_CONFIG } from "@/lib/config";

export const dynamic = "force-static";

export function GET() {
  const canonical = new URL("/codelabs", SITE_CONFIG.siteUrl).href;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#211940">
<title>CodeLabs | Interactive Coding Courses | FutureMinds AI</title>
<meta name="description" content="Learn by building. Explore 28 browser coding lessons in JavaScript, pixel art, games, HTML and CSS, and everyday automation. Start with a free lesson.">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="/icon.png">
<link rel="stylesheet" href="/codelabs-assets/fresh.css">
<link rel="stylesheet" href="/codelabs-assets/academy.css">
<link rel="stylesheet" href="/codelabs-assets/pilot.css">
<link rel="stylesheet" href="/codelabs-assets/release.css">
</head>
<body>
<a class="skip" href="#view">Skip to content</a>
<header class="mast"><div class="shell mast-inner">
<a class="brand" href="/codelabs#library"><span class="brand-icon" aria-hidden="true">&gt;_</span><span>FutureMinds <b>CodeLabs</b></span></a>
<nav aria-label="Main"><a href="#library">Courses</a><a href="#course">First Lines</a><a href="#progress">Progress</a><a href="/codelabs/signup">Sign up / sign in</a><a href="/">Main website</a></nav>
</div></header>
<main class="shell" id="view" tabindex="-1">
<header class="intro"><p class="eyebrow">FUTUREMINDS CODELABS</p><h1>Learn coding by building</h1><p class="intro-copy">28 short lessons across five courses. Start with one line, draw pixel art, code a rover game, build a web page, or automate a task.</p></header>
<noscript><p>Enable JavaScript to use the interactive editors. You can still explore <a href="/online-coding-classes-for-kids">live online classes</a>.</p></noscript>
</main>
<footer class="shell foot">FutureMinds AI <span>·</span> Try the first lesson without an account. Drafts stay in this tab; progress stays in this browser. <a href="/privacy">Privacy</a> <span>·</span> <a href="/child-safety">Child safety</a></footer>
<script type="module" src="/codelabs-assets/fresh.mjs?v=membership-1"></script>
</body>
</html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' data:; worker-src 'self'; connect-src 'none'; base-uri 'none'; object-src 'none'; form-action 'none'; frame-ancestors 'none'",
      "X-Content-Type-Options": "nosniff",
      "X-Frame-Options": "DENY",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=()",
    },
  });
}
