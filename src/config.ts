// ─────────────────────────────────────────────────────────────────────────────
// WEDDING WEBSITE CONFIG
// Edit this file to personalise the site for your event.
// Lines marked TODO still need your details before you deploy.
// ─────────────────────────────────────────────────────────────────────────────

export interface EnquiryContact {
  /** e.g. "Ada Okafor" */
  name?: string;
  /** e.g. "Travel & Accommodation" */
  role?: string;
  /** International format, e.g. "+234 803 000 0000". Shows a "Call" button. */
  phone?: string;
  /** Set to true to also show a WhatsApp button for the phone number above. */
  whatsapp?: boolean;
  /** Shows an "Email" button. */
  email?: string;
}

export interface BankDetail {
  label: string;
  value: string;
  /** Show a tap-to-copy button for this line */
  copyable?: boolean;
  /** Display this value large (e.g. the account number) */
  highlight?: boolean;
}

export interface GalleryPhoto {
  /** Path inside /public, e.g. "/gallery/01.jpg" */
  src: string;
  alt: string;
  /** Optional caption shown over the photo */
  caption?: string;
}

export const config = {
  // ── Couple ──────────────────────────────────────────────────────────────────
  partner1: "Chidinma",
  partner2: "Ebenezer",
  /** Full names shown in the hero: surname on top, given names below */
  partner1Surname: "Alozie",
  partner1GivenNames: "Chidinma Carol",
  partner2Surname: "Emelogu",
  partner2GivenNames: "Ebenezer Ezionyinye",
  /** Short conjunction shown between names (e.g. "et", "&", "and") */
  conjunction: "&",

  // ── Dates ───────────────────────────────────────────────────────────────────
  /**
   * Ceremony start in UTC ISO format.
   * Countdown and calendar links are derived from this.
   * Nigeria (WAT) is UTC+1, so 09:00Z = 10:00 AM in Aba.
   * TODO: confirm the real ceremony time and adjust these three values together.
   */
  eventStartUTC: "2027-01-31T09:00:00Z",
  eventEndUTC:   "2027-01-31T20:00:00Z",
  /** Doors/seating open — shown as the event time */
  seatingStartUTC: "2027-01-31T09:00:00Z",

  /** Human-readable date shown in the event details card */
  eventDateDisplay: "January 31, 2027",
  /** Human-readable day shown as subtext */
  eventDayDisplay: "Sunday",
  /** Subtext under the time (must match the time above) */
  seatingCopy: "Ceremony begins at 10:00 AM WAT",

  /** Shown in the countdown once the wedding date has passed */
  postWeddingHeadline: "We're Married!",
  postWeddingSubtext: "Thank you for celebrating with us",

  /** Year shown in the "Est." badge */
  establishmentYear: "2027",

  // ── Venue ───────────────────────────────────────────────────────────────────
  venueLabel: "Church Service",
  venueDisplay: "Seventh Day Adventist Church, Mawa Farm, No. 4 Ngozi Avenue off 125 Faulks Road, Aba, Abia State.",
  venueSubtext: "Solemnization of Holy Matrimony",

  receptionLabel: "Reception",
  receptionDisplay: "Ogbonnaya Onu Polytechnic, Aba, Abia State",
  receptionSubtext: "To Follow Immediately after the Church Service",

  // ── Enquiries (travel & accommodation) ──────────────────────────────────────
  /**
   * People guests can contact about travel and places to stay.
   * TODO: add your contacts. While this list is empty the section shows
   * "contact details coming soon". Example:
   *   { name: "Ada Okafor", role: "Travel & Accommodation", phone: "+234 803 000 0000", whatsapp: true, email: "ada@example.com" },
   */
  enquiryContacts: [
    { phone: "+234 816 301 9068", whatsapp: true },
    { phone: "+234 816 624 2339", whatsapp: true },
  ] as EnquiryContact[],

  // ── Pre-wedding photo slideshow ─────────────────────────────────────────────
  /**
   * Put your photos in the folder  public/gallery/  and list them here, e.g.
   *   { src: "/gallery/01.jpg", alt: "Chidinma and Ebenezer at the beach" },
   * While this list is empty the section shows a "coming soon" message.
   * Tip: resize photos to about 2000px on the long side so they load fast.
   */
  gallery: [] as GalleryPhoto[],

  // ── Gift registry ────────────────────────────────────────────────────────────
  bankAccounts: [
    {
      currency: "NGN",
      label: "Naira",
      symbol: "₦",
      details: [
        { label: "Bank", value: "Guaranty Trust Bank (GTBank)" },
        { label: "Account Name", value: "Ebenezer Emelogu" },
        { label: "Account Number", value: "0221595599", copyable: true, highlight: true },
      ],
    },
    {
      currency: "USD",
      label: "US Dollar",
      symbol: "$",
      details: [
        { label: "Bank", value: "Lead Bank" },
        { label: "Account Name", value: "Ebenezer Emelogu" },
        { label: "Account Number", value: "214429708774", copyable: true, highlight: true },
        { label: "Account Type", value: "Checking" },
        // TODO: double-check this routing number with your bank — 021000021 is usually JPMorgan Chase's.
        { label: "Routing Number", value: "021000021", copyable: true },
        { label: "Bank Address", value: "1801 Main St. Kansas City, MO 64108, USA" },
      ],
    },
    {
      currency: "GBP",
      label: "British Pound",
      symbol: "£",
      details: [
        { label: "Bank", value: "Clear Junction Limited" },
        { label: "Account Name", value: "Ebenezer Ezionyinye Emelogu" },
        { label: "Account Number", value: "42759186", copyable: true, highlight: true },
        { label: "Sort Code", value: "041307", copyable: true },
        { label: "IBAN", value: "GB36CLJU04130742759186", copyable: true },
        { label: "Bank Address", value: "307 Euston Rd, London, NW1 3AD" },
      ],
    },
  ] as { currency: string; label: string; symbol: string; details: BankDetail[] }[],

  /** USDT on the Tron network (TRC20). Set to "" to hide the crypto card. */
  usdtTronAddress: "TZD8LJshZeqqdabjQBrZvqRuVkDRnLyTKD",

  // ── Dress code / Color of the Day ───────────────────────────────────────────
  /**
   * Each entry becomes a selectable color swatch with two outfit photos.
   * Put your images in  public/dress-code/  and point the paths below at them.
   */
  /** Optional dress code note shown beneath the color swatches. "" hides it. */
  colorOfDayDisclaimer: "" as string | null,

  colorOfDay: [
    {
      name: "Sage Green",
      hex: "#9CAF88",
      description: "Soft, muted sage green",
      images: [
        { src: "/dress-code/placeholder-person-1.svg", alt: "Ebenezer in sage green" },
        { src: "/dress-code/placeholder-person-2.svg", alt: "Chidinma in sage green" },
      ],
    },
    {
      name: "Peach",
      hex: "#F4B79B",
      description: "Soft, warm peach",
      images: [
        { src: "/dress-code/placeholder-person-1.svg", alt: "Ebenezer in peach" },
        { src: "/dress-code/placeholder-person-2.svg", alt: "Chidinma in peach" },
      ],
    },
    {
      name: "Champagne Gold",
      hex: "#D8BF8C",
      description: "Light, warm champagne gold",
      images: [
        { src: "/dress-code/placeholder-person-1.svg", alt: "Ebenezer in champagne gold" },
        { src: "/dress-code/placeholder-person-2.svg", alt: "Chidinma in champagne gold" },
      ],
    },
  ],

  // ── Music ────────────────────────────────────────────────────────────────────
  /** Path to the background audio file in /public. Set to "" to disable. */
  musicSrc: "/audio/background-music.mp3",

  // ── Quote ────────────────────────────────────────────────────────────────────
  /** Displayed in the event details section. Set to "" to hide. */
  quote: "Our story was written before we were formed. Today, two hearts becoming one home is a reality. Our choice of being together is for every season and forever. Here's a toast to a love that is always meant to be." as string,
  quoteAttribution: "Chidinma & Ebenezer" as string,

  // ── SEO / Social ─────────────────────────────────────────────────────────────
  siteTitle: "Chidinma & Ebenezer 2027",
  siteDescription: "Join us for the marriage ceremony of Chidinma and Ebenezer on January 31, 2027. A celebration of love and faith.",
  // Optional: your handle (for example "@yourhandle") or leave empty.
  twitterHandle: "",
};
