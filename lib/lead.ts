// Lead capture shared by the forms (browser) and /api/lead (server).
// Decided by Phiwe, 30 Nov 2026: leads go to a Google Sheet for now ("we will use supabase later, lets use a
// google sheets for now"). Zdrawer's own email address is still [TO CONFIRM], so it is not shown anywhere.

// [PLACEHOLDER: replace with the business number] Phiwe, 30 Nov: "for my number this will a placeholder for
// now". Change the number here only; every WhatsApp link, "or call" link and message uses these.
const PHONE_LOCAL = "0838228406";
export const PHONE_DISPLAY = `${PHONE_LOCAL.slice(0, 3)} ${PHONE_LOCAL.slice(3, 6)} ${PHONE_LOCAL.slice(6)}`;
const PHONE_INTL = "27" + PHONE_LOCAL.slice(1);
export const PHONE_TEL = `tel:+${PHONE_INTL}`;

export function whatsappLink(message: string) {
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(message)}`;
}

export const WA_MERCHANT = whatsappLink("Hi, I own a shop and I'm interested in Zdrawer.");
export const WA_CUSTOMER = whatsappLink("Hi, I'd like to sign up for Zdrawer.");

// "Industry" with more options (Phiwe, 30 Nov: "have more options for business (maybe say industry)").
export const OTHER_INDUSTRY = "Other (please specify)";
export const INDUSTRIES = [
  "Café & coffee",
  "Bakery",
  "Restaurant & takeaway",
  "Spaza & convenience store",
  "Grocery, fruit & veg",
  "Butchery",
  "Liquor store",
  "Hair, beauty & barber",
  "Clothing & fashion",
  "Pharmacy & health",
  "Hardware & building",
  "Electronics & phone repair",
  "Car wash & auto services",
  "Fitness & wellness",
  "Laundry & dry cleaning",
  "Printing & stationery",
  "Pet store & vet",
  "Florist & gifts",
  OTHER_INDUSTRY,
] as const;

export type MerchantLead = {
  type: "merchant";
  shopName: string;
  ownerName: string;
  industry: string;
  industryOther: string; // filled only when industry is "Other (please specify)"
  area: string;
  phone: string;
  email: string; // optional (Phiwe, 30 Nov: "lets have include emails"); empty when not given
  consent: boolean;
};

// Customer sign-up / register interest (Phiwe, 30 Nov: "lets have it just be interested in signing up").
// Matches the parked profile model (MVP Development/Sign-up and Identity Model - parked 2026-11-30.md): the
// phone number is the account. No ID number here: that is only asked later, when the account is actually
// created with a one-time code.
// Area and the consent tick box were removed (Phiwe, 30 Nov: "we don't need this"). Consent is now a notice
// under the button, so every customer lead is recorded as consent: "notice shown". [TO CONFIRM with
// founder/attorney: is a notice enough under POPIA?]
export const CUSTOMER_NOTICE =
  "By signing up, you agree Zdrawer may contact you about your account. Your details won’t be shared or sold.";

export type CustomerLead = {
  type: "customer";
  firstName: string;
  surname: string;
  phone: string;
  email: string; // optional; empty when not given
  consent: "notice shown";
};

export type Lead = MerchantLead | CustomerLead;
export type FieldErrors = Partial<Record<string, string>>;

// South African numbers: 0XX XXX XXXX or +27 XX XXX XXXX; spaces, dashes and brackets are ignored.
export function normalisePhone(raw: string) {
  const digits = raw.replace(/[\s\-()]/g, "");
  if (/^0[1-9]\d{8}$/.test(digits)) return digits;
  if (/^\+27[1-9]\d{8}$/.test(digits)) return "0" + digits.slice(3);
  if (/^27[1-9]\d{8}$/.test(digits)) return "0" + digits.slice(2);
  return null;
}

// A simple shape check: something@something.something, no spaces.
export function isEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
}

const clean = (v: unknown, max = 120) => (typeof v === "string" ? v.trim().replace(/\s+/g, " ").slice(0, max) : "");

// Returns the cleaned lead, or the errors to show next to each field.
export function validateLead(input: Record<string, unknown>): { lead?: Lead; errors?: FieldErrors } {
  const errors: FieldErrors = {};
  const area = clean(input.area);
  const phoneRaw = clean(input.phone, 30);
  const phone = normalisePhone(phoneRaw);
  const email = clean(input.email, 160).toLowerCase();
  const consent = input.consent === true || input.consent === "on" || input.consent === "true";

  if (!phoneRaw) errors.phone = "Please add a phone number.";
  else if (!phone) errors.phone = "Please use a South African number, like 082 123 4567.";
  if (email && !isEmail(email)) errors.email = "Please check the email address, like name@example.co.za, or leave it empty.";

  if (input.type === "merchant") {
    const shopName = clean(input.shopName);
    if (!shopName) errors.shopName = "Please add the shop's name.";
    if (!area) errors.area = "Please add the area or suburb.";
    const ownerName = clean(input.ownerName);
    const industry = clean(input.industry, 60);
    const industryOther = industry === OTHER_INDUSTRY ? clean(input.industryOther, 80) : "";
    if (!ownerName) errors.ownerName = "Please add your name.";
    if (!INDUSTRIES.includes(industry as (typeof INDUSTRIES)[number])) errors.industry = "Please choose your industry.";
    else if (industry === OTHER_INDUSTRY && !industryOther) errors.industryOther = "Please tell us your industry.";
    if (!consent) errors.consent = "Please tick the box so we can contact you.";
    if (Object.keys(errors).length) return { errors };
    return { lead: { type: "merchant", shopName, ownerName, industry, industryOther, area, phone: phone!, email, consent } };
  }

  if (input.type === "customer") {
    const firstName = clean(input.firstName, 60);
    const surname = clean(input.surname, 60);
    if (!firstName) errors.firstName = "Please add your first name.";
    if (!surname) errors.surname = "Please add your surname.";
    if (Object.keys(errors).length) return { errors };
    return { lead: { type: "customer", firstName, surname, phone: phone!, email, consent: "notice shown" } };
  }

  return { errors: { form: "Unknown form." } };
}
