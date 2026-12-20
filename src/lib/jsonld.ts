import { AGRA_LOCALITIES, SITE_CONFIG } from "./config";

export const ORGANIZATION_ID = SITE_CONFIG.siteUrl + "/#organization";
export const ONLINE_CODING_PATH = "/online-coding-classes-for-kids";

export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": ORGANIZATION_ID,
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.siteUrl,
    logo: SITE_CONFIG.siteUrl + "/logo.png",
    description: "FutureMinds AI offers live online coding and AI classes for kids and private in-home mentorship in eligible Agra neighborhoods.",
    telephone: SITE_CONFIG.displayPhone.replace(/\s+/g, ""),
  };
}

export function getInHomeCodingSchema(locality?: string) {
  const path = locality ? "/agra/" + locality : "/";
  const localityName = AGRA_LOCALITIES.find(({ slug }) => slug === locality)?.name;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": SITE_CONFIG.siteUrl + path + "#in-home-coding",
    name: localityName
      ? "In-home AI and coding classes in " + localityName + ", Agra"
      : "In-home AI and coding classes in Agra",
    provider: { "@id": ORGANIZATION_ID },
    url: locality ? `${SITE_CONFIG.siteUrl}/agra/${locality}` : SITE_CONFIG.siteUrl,
    areaServed: (localityName ? [localityName] : SITE_CONFIG.primaryLocalities).map((name) => ({
      "@type": "Place",
      name: name + ", Agra, Uttar Pradesh",
    })),
  };
}

export function getOnlineCodingSchema() {
  const url = SITE_CONFIG.siteUrl + ONLINE_CODING_PATH;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": url + "#online-coding",
    name: "Online Coding & AI Classes for Kids",
    description: "FutureMinds AI offers live online coding and AI classes for children in and outside Agra.",
    url,
    provider: {
      "@id": ORGANIZATION_ID,
      "@type": "EducationalOrganization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.siteUrl,
    },
  };
}

export function getCourseSchemas() {
  const courses = [
    {
      id: "course-level-1",
      code: "LVL-01",
      name: "Digital Explorers & AI Logic (Agra)",
      description:
        "From screen addiction to computational intuition & creative storytelling. Covers computational thinking, algorithmic loops, AI demystification, Scratch 3.0, and digital hygiene for ages 8–10 in Agra, Uttar Pradesh.",
      audience: "Kids aged 8–10 in Agra",
    },
    {
      id: "course-level-2",
      code: "LVL-02",
      name: "AI Creators & Coding Apprentices (Agra)",
      description:
        "Bridging visual programming to authentic Python and web development. Covers Python 3 syntax, AI-assisted code generation, HTML5/CSS3, and generative sound/video for ages 11–13 in Agra, Uttar Pradesh.",
      audience: "Kids aged 11–13 in Agra",
    },
    {
      id: "course-level-3",
      code: "LVL-03",
      name: "Young AI Engineers & Data Architects (Agra)",
      description:
        "Mastering real-world APIs, computer vision, and machine learning models. Covers advanced Python, REST APIs, OpenCV computer vision, Pandas, and GitHub portfolios for ages 14–16 in Agra, Uttar Pradesh.",
      audience: "Kids aged 14–16 in Agra",
    },
    {
      id: "course-level-4",
      code: "LVL-04",
      name: "Future Innovators & Product Founders (Agra)",
      description:
        "Building production-grade AI micro-SaaS and university-ready capstone systems. Covers autonomous multi-agent AI frameworks, full-stack web apps, Next.js, FastAPI, and local LLMs for ages 16–18 in Agra, Uttar Pradesh.",
      audience: "Kids aged 16–18 in Agra",
    },
  ];

  return courses.map((course) => ({
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `https://www.futuremindsai.online/#${course.id}`,
    name: course.name,
    description: course.description,
    courseCode: course.code,
    provider: { "@id": ORGANIZATION_ID },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
      audienceType: course.audience,
    },
    offers: [
      {
        "@type": "Offer",
        name: "3-Class In-Home Starter Pack",
        price: "999",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_CONFIG.siteUrl}/?plan=starter#book`,
      },
      {
        "@type": "Offer",
        name: "VIP In-Home 1-to-1 Mentorship (Quarterly Monthly Rate)",
        price: "5949",
        priceCurrency: "INR",
        availability: "https://schema.org/InStock",
        url: `${SITE_CONFIG.siteUrl}/#pricing`,
      },
    ],
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      location: {
        "@type": "Place",
        name: `Student Residence (${SITE_CONFIG.city}, Uttar Pradesh, India)`,
        address: {
          "@type": "PostalAddress",
          addressLocality: SITE_CONFIG.city,
          addressRegion: "UP",
          addressCountry: "IN",
        },
      },
    },
  }));
}

export function getJsonLdSchemas() {
  return [getOrganizationSchema(), getInHomeCodingSchema(), ...getCourseSchemas()];
}
