// Central configuration for FutureMinds AI contact details and local Agra SEO data

export interface AgraLocalityInfo {
  slug: string;
  name: string;
  pinCode: string;
  landmarks: string;
  schools: string;
  winterNote: string;
  areaProfile: string;
  popularTrack: string;
}

export const AGRA_LOCALITIES: AgraLocalityInfo[] = [
  {
    slug: "civil-lines",
    name: "Civil Lines",
    pinCode: "282002",
    landmarks: "near Paliwal Park, Sanjay Place & St. Peter's College",
    schools: "St. Peter's College, St. Paul's Church College, St. Patrick's Junior College",
    winterNote: "Weekend & December Winter AI Bootcamp slots open in Civil Lines.",
    areaProfile:
      "Families in Civil Lines frequently juggle ICSE/ISC BlueJ Java coursework alongside competitive Olympiads. Our mentors come directly to residences off Mahatma Gandhi Road and Wazirpura Road so students skip evening traffic bottlenecks.",
    popularTrack: "ICSE BlueJ Java + AI Agents & Olympiad Logic (Ages 11-17)",
  },
  {
    slug: "dayalbagh",
    name: "Dayalbagh",
    pinCode: "282005",
    landmarks: "near DEI Campus, Pushpanjali & Radha Nagar",
    schools: "DPS Agra, REI Intermediate College, Dayalbagh Educational Institute",
    winterNote: "In-home 1-on-1 & small-cohort Winter AI Bootcamp open in Dayalbagh.",
    areaProfile:
      "Dayalbagh's quiet residential colonies and DEI academic ecosystem make it ideal for deep 75-minute in-home robotics, Python, and science-fair mentorship without crossing the city to Sanjay Place.",
    popularTrack: "CBSE AI Code 417, Python Data Science & Hardware Kits (Ages 8-16)",
  },
  {
    slug: "fatehabad-road",
    name: "Fatehabad Road",
    pinCode: "282001",
    landmarks: "near TDI Mall, Taj East Gate & Jaypee Palace",
    schools: "G.D. Goenka Public School, Delhi Public School Tajganj",
    winterNote: "Evening & weekend in-home AI mentors available across Fatehabad Road.",
    areaProfile:
      "Hospitality, business, and international-school families along Fatehabad Road and Kalal Kheria save 60+ minutes of round-trip commute by hosting private AI and web-app sessions in their own study room.",
    popularTrack: "Full-Stack Next.js Web Apps, AI Chatbots & Global Portfolios (Ages 10-17)",
  },
  {
    slug: "kamla-nagar",
    name: "Kamla Nagar",
    pinCode: "282004",
    landmarks: "near Central Bank Road, Balkeshwar & Main Market",
    schools: "St. Conrad's Inter College, Simpkins School, Holy Public School",
    winterNote: "Limited 1-on-1 & sibling cohort slots open in Kamla Nagar this December.",
    areaProfile:
      "Kamla Nagar and Balkeshwar parents love our Boutique Sibling Cohort option (₹3,399/student/mo), where 2-3 cousins or neighbors learn Python and Scratch together at one home.",
    popularTrack: "Sibling/Friend Cohort Coding + CBSE/ICSE Exam Mastery (Ages 8-15)",
  },
  {
    slug: "khandari",
    name: "Khandari",
    pinCode: "282002",
    landmarks: "near Khandari Crossing, RBI Colony & St. Conrad's",
    schools: "St. Conrad's Inter College, Kendriya Vidyalaya, Sharda World School",
    winterNote: "Fast-track December Python & AI mentorship slots available in Khandari.",
    areaProfile:
      "Instead of crowded coaching centers near Khandari Crossing, students receive individualized 1-on-1 Python debugging, practical file preparation, and generative AI literacy tailored to their school grade.",
    popularTrack: "Class 9-12 Python Practicals, SQL & Computer Vision Projects",
  },
  {
    slug: "sanjay-place",
    name: "Sanjay Place",
    pinCode: "282002",
    landmarks: "near Cosmos Mall, Surya Nagar & Hari Parvat",
    schools: "St. Peter's College, St. Clare's Senior Secondary School",
    winterNote: "Dedicated after-school & weekend AI mentorship near Sanjay Place.",
    areaProfile:
      "Busy professionals working around Sanjay Place rely on our structured bi-weekly video progress updates and vetted mentors visiting their homes in Surya Nagar and Professor's Colony.",
    popularTrack: "Productivity AI Engineering, Game Physics & GitHub Portfolios",
  },
  {
    slug: "shastripuram",
    name: "Shastripuram",
    pinCode: "282007",
    landmarks: "near Shastripuram Crossing, Sikandra-Bodla Road",
    schools: "Boston Public School, Gayatri Public School, Prelude Public School",
    winterNote: "In-home 1-on-1 & 2-week Winter AI Bootcamp open in Shastripuram.",
    areaProfile:
      "Growing residential sectors across Shastripuram often lack quality hands-on AI instructors nearby. FutureMinds AI brings high-spec robotics kits and structured Python roadmaps directly to your doorstep.",
    popularTrack: "Scratch Logic, Python Foundations & Safe AI Literacy (Ages 8-14)",
  },
  {
    slug: "tajganj",
    name: "Tajganj",
    pinCode: "282001",
    landmarks: "near Vibhav Nagar, Shilpgram & Shamshabad Road",
    schools: "G.D. Goenka, Army Public School, St. George's College",
    winterNote: "Private in-home AI & Robotics mentors covering all Tajganj sectors.",
    areaProfile:
      "From Vibhav Nagar to Shamshabad Road, our flexible 24-hour rescheduling policy supports Army Public School and CBSE/ICSE families through unit tests, practicals, and family travel.",
    popularTrack: "3D Game Development, Robotics & CBSE AI Subject Code 417",
  },
  {
    slug: "sikandra",
    name: "Sikandra",
    pinCode: "282007",
    landmarks: "near Kargil Petrol Pump, Bodla & Awas Vikas",
    schools: "Boston Public School, Holy Public Junior College, Prelude Public School",
    winterNote: "December Winter Coding Camp & 1-on-1 home tuition open in Sikandra.",
    areaProfile:
      "Parents across Sikandra, Awas Vikas, and Bodla choose our ₹999 3-Class Home Starter Pack to test real hands-on coding with their child before committing to a quarterly mentorship plan.",
    popularTrack: "₹999 3-Class Starter Pack -> Python & AI App Building (Ages 8-17)",
  },
];

export const SITE_CONFIG = {
  name: "FutureMinds AI",
  siteUrl: "https://www.futuremindsai.online",
  city: "Agra",
  adminEmail: "asifahmed959@gmail.com",
  // Secret passcode to unlock Instructor Project Upload modal
  instructorPasscode: "futureminds7017",
  // WhatsApp & Click-to-Call concierge number (Agra +91)
  whatsappNumber: "917017813285",
  telHref: "tel:+917017813285",
  displayPhone: "+91 70178 13285",
  email: "asifahmed959@gmail.com",
  tagline: "Agra's Premier 1-on-1 AI & Technology Mentorship for Kids",
  targetAges: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  primaryLocalities: AGRA_LOCALITIES.map((l) => l.name),
};
