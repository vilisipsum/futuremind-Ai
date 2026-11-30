// Central configuration for FutureMinds AI contact details and security

export interface AgraLocalityInfo {
  slug: string;
  name: string;
  landmarks: string;
  schools: string;
  winterNote: string;
}

export const AGRA_LOCALITIES: AgraLocalityInfo[] = [
  {
    slug: "civil-lines",
    name: "Civil Lines",
    landmarks: "near Paliwal Park, Sanjay Place & St. Peter's College",
    schools: "St. Peter's College, St. Paul's Church College, St. Patrick's Junior College",
    winterNote: "Weekend & December Winter AI Bootcamp slots open in Civil Lines.",
  },
  {
    slug: "dayalbagh",
    name: "Dayalbagh",
    landmarks: "near DEI Campus, Pushpanjali & Radha Nagar",
    schools: "DPS Agra, REI Intermediate College, Dayalbagh Educational Institute",
    winterNote: "In-home 1-on-1 & small-cohort Winter AI Bootcamp open in Dayalbagh.",
  },
  {
    slug: "fatehabad-road",
    name: "Fatehabad Road",
    landmarks: "near TDI Mall, Taj East Gate & Jaypee Palace",
    schools: "G.D. Goenka Public School, Delhi Public School Tajganj",
    winterNote: "Evening & weekend in-home AI mentors available across Fatehabad Road.",
  },
  {
    slug: "kamla-nagar",
    name: "Kamla Nagar",
    landmarks: "near Central Bank Road, Balkeshwar & Main Market",
    schools: "St. Conrad's Inter College, Simpkins School, Holy Public School",
    winterNote: "Limited 1-on-1 & sibling cohort slots open in Kamla Nagar this December.",
  },
  {
    slug: "khandari",
    name: "Khandari",
    landmarks: "near Khandari Crossing, RBI Colony & St. Conrad's",
    schools: "St. Conrad's Inter College, Kendriya Vidyalaya, Sharda World School",
    winterNote: "Fast-track December Python & AI mentorship slots available in Khandari.",
  },
  {
    slug: "sanjay-place",
    name: "Sanjay Place",
    landmarks: "near Cosmos Mall, Surya Nagar & Hari Parvat",
    schools: "St. Peter's College, St. Clare's Senior Secondary School",
    winterNote: "Dedicated after-school & weekend AI mentorship near Sanjay Place.",
  },
  {
    slug: "shastripuram",
    name: "Shastripuram",
    landmarks: "near Shastripuram Crossing, Sikandra-Bodla Road",
    schools: "Boston Public School, Gayatri Public School, Prelude Public School",
    winterNote: "In-home 1-on-1 & 2-week Winter AI Bootcamp open in Shastripuram.",
  },
  {
    slug: "tajganj",
    name: "Tajganj",
    landmarks: "near Vibhav Nagar, Shilpgram & Shamshabad Road",
    schools: "G.D. Goenka, Army Public School, St. George's College",
    winterNote: "Private in-home AI & Robotics mentors covering all Tajganj sectors.",
  },
  {
    slug: "sikandra",
    name: "Sikandra",
    landmarks: "near Kargil Petrol Pump, Bodla & Awas Vikas",
    schools: "Boston Public School, Holy Public Junior College, Prelude Public School",
    winterNote: "December Winter Coding Camp & 1-on-1 home tuition open in Sikandra.",
  },
];

export const SITE_CONFIG = {
  name: "FutureMinds AI",
  city: "Agra",
  adminEmail: "asifahmed959@gmail.com",
  // Secret passcode to unlock Instructor Project Upload modal
  instructorPasscode: "futureminds7017",
  // WhatsApp concierge number (update to your +91 Agra number for Google Business Profile NAP)
  whatsappNumber: "17025095220",
  displayPhone: "+1 (702) 509-5220",
  email: "asifahmed959@gmail.com",
  tagline: "Agra's Premier 1-on-1 AI & Technology Mentorship for Kids",
  targetAges: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17],
  primaryLocalities: AGRA_LOCALITIES.map((l) => l.name),
};
