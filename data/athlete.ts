/**
 * Athlete-supplied competition record and site content.
 * Planned events remain explicitly unconfirmed until verified.
 */
export const SITE_URL = "https://www.kickboxer-harsh.online";

export const athlete = {
  name: "Harsh Bharti",
  headline: "Indian Competitive Kickboxer",
  region: "Himachal Pradesh, India",
  discipline: "Full Contact Kickboxing",
  weightClass: "−54 kg Full Contact",
  email: "kickboxerharsh@gmail.com",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/harsh_bharti5?vrfl=NmhnZ3M3MWdhbDMw" },
    { label: "Facebook", href: "https://www.facebook.com/share/1ERw93PBWt/" },
    { label: "YouTube", href: "https://youtube.com/@kickboxerharsh?si=wMdeCiRbkroEMKWb" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-bharti-931b31251?utm_source=share_via&utm_content=profile&utm_medium=member_android" },
  ],
} as const;

export type ResultKind = "gold" | "silver" | "bronze" | "placed" | "participant";

export interface CompetitionRecord {
  year: number;
  headline: string;
  kind: ResultKind;
  event: string;
  location: string;
  category?: string;
  date?: string;
}

/** Newest first. Records and qualifiers supplied by the athlete. */
export const competitionRecords: CompetitionRecord[] = [
  {
    year: 2026,
    headline: "5th Place",
    kind: "placed",
    event: "National Kickboxing Championship — Seniors & Masters",
    location: "Indore, Madhya Pradesh",
    category: "−54 kg Full Contact",
    date: "8–12 September",
  },
  {
    year: 2025,
    headline: "Silver Medal",
    kind: "silver",
    event: "Senior National Kickboxing Championship",
    location: "Raipur",
  },
  {
    year: 2025,
    headline: "Participant",
    kind: "participant",
    event: "Kickboxing Inter-University Championship",
    location: "Swami Vivekanand Subharti University, Meerut",
    date: "12–16 March",
  },
  {
    year: 2024,
    headline: "Bronze Medal",
    kind: "bronze",
    event: "National Kickboxing Championship",
    location: "Siliguri",
  },
  {
    year: 2023,
    headline: "Silver Medal",
    kind: "silver",
    event: "National Kickboxing Championship",
    location: "Ranchi",
  },
  {
    year: 2022,
    headline: "Two Gold Medals",
    kind: "gold",
    event: "WAKO India Open National Tournament",
    location: "New Delhi",
  },
  {
    year: 2018,
    headline: "Participant",
    kind: "participant",
    event: "Junior National Kickboxing Championship",
    location: "Shoolini University, Solan, Himachal Pradesh",
  },
];

export const PLANNED_NOTE =
  "Event dates and host locations reflect the federation calendar details supplied by the athlete. These are target competitions only; the athlete’s eligibility, selection, entry, and participation are not confirmed.";

export interface PlannedGoal {
  name: string;
  status: "Planned goal";
  planningWindow: string;
  targetLocation: string;
  note?: string;
}

/** Official event date; athlete-specific selection and participation remain unconfirmed. */
export const plannedGoals2027: PlannedGoal[] = [
  {
    name: "WAKO Senior World Kickboxing Championship 2027",
    status: "Planned goal",
    planningWindow: "18–28 November 2027",
    targetLocation: "Tashkent, Uzbekistan",
    note: "The WAKO 2027 calendar lists the Senior, Veterans and Para-kickboxing World Championship in Tashkent, 18–28 November 2027. Harsh Bharti’s individual selection, qualification, entry and participation are not confirmed.",
  },
];

export const sponsorshipGoal = {
  event: "WAKO Senior World Kickboxing Championship 2027",
  location: "Tashkent, Uzbekistan",
  requestedFunding: "₹6–7 lakh",
  currentFunding: "Partial support indicated; amount reconciliation pending",
  selectionStatus: "Not yet confirmed",
  contactEmail: "kickboxerharsh@gmail.com",
  note: "Preliminary fundraising target for preparation and participation planning for the WAKO Senior World Championship 2027 only. The final itemised budget and funding gap must be verified with official event documents and supplier quotations.",
} as const;

export const sponsorPackages = [
  {
    tier: "Title Sponsor",
    name: "Presenting Partner",
    contribution: "₹3,00,000–₹3,50,000 (proposed)",
    perks: ["Proposed title association: “Harsh Bharti’s World Championship Campaign powered by [Brand]”", "Top-priority logo placement on agreed campaign creatives and athlete website", "Dedicated sponsor announcement and agreed social media features", "Brand integration in approved training and preparation content", "Post-campaign impact and utilisation report"],
  },
  {
    tier: "Official Sponsor",
    name: "Official Campaign Partner",
    contribution: "₹1,50,000–₹2,00,000 (proposed)",
    perks: ["Official sponsor designation for the campaign", "Prominent logo placement on agreed digital creatives", "Dedicated social media acknowledgement", "Brand mention in campaign updates", "Post-campaign report"],
  },
  {
    tier: "Associate Sponsor",
    name: "Associate Partner",
    contribution: "₹50,000–₹1,00,000 (proposed)",
    perks: ["Associate sponsor designation", "Logo placement on selected campaign materials", "Social media acknowledgement", "Preparation journey updates"],
  },
  {
    tier: "Supporting Partner",
    name: "Supporting Sponsor",
    contribution: "₹10,000–₹50,000 or in-kind support (proposed)",
    perks: ["Supporting partner acknowledgement", "Website or campaign logo listing", "Thank-you social media mention", "Recognition in the post-campaign report"],
  },
  {
    tier: "Official Equipment / Nutrition Partner",
    name: "Product & Performance Partner",
    contribution: "Product or service support (to be agreed)",
    perks: ["Partner acknowledgement by category", "Agreed product-in-use content", "Website partner listing", "Campaign impact acknowledgement"],
  },
];

export const downloads = {
  cv: "/downloads/Harsh-Bharti-CV.pdf",
  athleteProfile: "/media/Harsh-Bharti-Athlete-Profile.pdf",
  sponsorshipProposal: "/downloads/sponsorship-proposal.pdf",
} as const;
