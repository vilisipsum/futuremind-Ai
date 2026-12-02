import { SITE_CONFIG } from "./config";

export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["EducationalOrganization", "LocalBusiness"],
    "@id": "https://www.futuremindsai.online/#organization",
    name: `${SITE_CONFIG.name} — Agra, Uttar Pradesh`,
    alternateName: "FutureMinds AI Agra",
    url: "https://www.futuremindsai.online",
    logo: "https://www.futuremindsai.online/logo.png",
    image: "https://www.futuremindsai.online/logo.png",
    description: `Premier 1-on-1 private in-home AI, Python & Coding mentorship for children aged 8–17 across ${SITE_CONFIG.city}, Uttar Pradesh.`,
    telephone: SITE_CONFIG.displayPhone.replace(/\s+/g, ""),
    priceRange: "₹3,399 - ₹9,999",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Private In-Home Service Area",
      addressLocality: SITE_CONFIG.city,
      addressRegion: "Uttar Pradesh",
      postalCode: "282001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 27.1767,
      longitude: 78.0081,
    },
    areaServed: SITE_CONFIG.primaryLocalities.map((locality) => ({
      "@type": "AdministrativeArea",
      name: `${locality}, ${SITE_CONFIG.city}, Uttar Pradesh`,
    })),
    knowsAbout: [
      "Artificial Intelligence for Kids",
      "Python Programming",
      "Prompt Engineering",
      "Computer Vision & OpenCV",
      "Machine Learning Models",
      "Web Development & Next.js",
      "Game Development",
      "Digital Safety & Responsible AI",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "In-Home AI & Coding Mentorship Programs",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "VIP In-Home 1-to-1 AI Mentorship (Agra)",
            description: "2 private in-home sessions per week with dedicated AI instructor visiting your residence in Agra, Uttar Pradesh.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mastery & Hackathon Elite Mentorship (Agra)",
            description: "Advanced AI engineering, OpenCV computer vision, and global hackathon portfolio guidance for students in Agra.",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Boutique Sibling / Cohort Class (Agra)",
            description: "Group private class for 2–3 siblings or friends learning together at one residence in Agra.",
          },
        },
      ],
    },
    sameAs: [`https://wa.me/${SITE_CONFIG.whatsappNumber}`],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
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
      credential:
        "Interactive Animated Storybook with Custom AI Voiceover Capstone Certificate",
    },
    {
      id: "course-level-2",
      code: "LVL-02",
      name: "AI Creators & Coding Apprentices (Agra)",
      description:
        "Bridging visual programming to authentic Python and web development. Covers Python 3 syntax, AI-assisted code generation, HTML5/CSS3, and generative sound/video for ages 11–13 in Agra, Uttar Pradesh.",
      audience: "Kids aged 11–13 in Agra",
      credential:
        "Personalized Agra Tourism Web Portal with AI Chatbot Capstone Certificate",
    },
    {
      id: "course-level-3",
      code: "LVL-03",
      name: "Young AI Engineers & Data Architects (Agra)",
      description:
        "Mastering real-world APIs, computer vision, and machine learning models. Covers advanced Python, REST APIs, OpenCV computer vision, Pandas, and GitHub portfolios for ages 14–16 in Agra, Uttar Pradesh.",
      audience: "Kids aged 14–16 in Agra",
      credential:
        "Autonomous Computer Vision Hand Gesture Controller Capstone Certificate",
    },
    {
      id: "course-level-4",
      code: "LVL-04",
      name: "Future Innovators & Product Founders (Agra)",
      description:
        "Building production-grade AI micro-SaaS and university-ready capstone systems. Covers autonomous multi-agent AI frameworks, full-stack web apps, Next.js, FastAPI, and local LLMs for ages 16–18 in Agra, Uttar Pradesh.",
      audience: "Kids aged 16–18 in Agra",
      credential:
        "Full-Stack AI Productivity SaaS Deployed on Custom Domain Capstone Certificate",
    },
  ];

  return courses.map((course) => ({
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `https://www.futuremindsai.online/#${course.id}`,
    name: course.name,
    description: course.description,
    courseCode: course.code,
    provider: {
      "@type": "EducationalOrganization",
      "@id": "https://www.futuremindsai.online/#organization",
      name: `${SITE_CONFIG.name} Agra`,
      sameAs: "https://www.futuremindsai.online",
    },
    educationalCredentialAwarded: course.credential,
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
      audienceType: course.audience,
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "In-Person Private In-Home Mentorship",
      location: {
        "@type": "Place",
        name: `Student Residence (${SITE_CONFIG.city}, Uttar Pradesh, India)`,
      },
      courseWorkload: "PT2H",
    },
  }));
}

export function getFaqSchema() {
  const faqs = [
    {
      q: "Where can I find 1-on-1 private in-home AI and coding classes for kids in Agra, Uttar Pradesh?",
      a: "FutureMinds AI provides premier 1-on-1 private in-home AI, Python, and coding classes for children aged 8–17 across all major localities in Agra, Uttar Pradesh (including Dayalbagh, Civil Lines, Kamla Nagar, Tajganj, Khandari, Sanjay Place, Shastri Nagar, Trans Yamuna, and Fatehabad Road). Mentors visit your home with all required equipment.",
    },
    {
      q: "How does the in-home private mentorship work in Agra?",
      a: "Our certified AI mentor visits your residence at your selected weekly schedule (typically 2 sessions of 60–75 minutes). The mentor brings the required lesson roadmap, coding IDEs, and specialized hardware modules. Your child learns with 100% dedicated attention without travel fatigue.",
    },
    {
      q: "Does my child need prior coding or advanced math background?",
      a: "No prior experience is necessary. Level 1 starts with intuitive computational puzzles and creative visual AI storytelling. For older students (ages 14+), our personalized assessment will place them at the exact right altitude to ensure they are both comfortable and intellectually stimulated.",
    },
    {
      q: "What hardware or laptop is required?",
      a: "Any standard home laptop or desktop (Windows, Mac, or Linux) with Google Chrome and a working internet connection is sufficient. For advanced computer vision and hardware robotics modules, our mentor brings specialized lab equipment during the sessions.",
    },
    {
      q: "How do you prevent children from using AI to copy school homework?",
      a: "Our core curriculum teaches the 'Think First, Audit Always' framework. We strictly teach prompt architecture as a brainstorming and debugging partner, not an answer-copying machine. Children learn to question machine outputs, detect hallucinations, and understand the code behind every AI generation.",
    },
    {
      q: "What happens if our child has school exams or travels?",
      a: "We provide complete scheduling flexibility with our 24-hour advance notice rescheduling policy. Missed classes can be paused or banked so your family never loses a session due to school unit tests or family travel.",
    },
    {
      q: "What is the Free 60-Minute Discovery Class in Agra?",
      a: "The Discovery Class is an obligation-free, hands-on masterclass conducted at your home in Agra. Your child meets the instructor, builds their first interactive AI mini-project, and gets a personalized skills roadmap. It allows parents to see our pedagogy in action before any commitment.",
    },
  ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.futuremindsai.online/#faq",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function getJsonLdSchemas() {
  return [getLocalBusinessSchema(), ...getCourseSchemas(), getFaqSchema()];
}
