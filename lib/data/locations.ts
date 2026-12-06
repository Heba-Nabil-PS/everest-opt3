import type { Localized } from "./types";

/** What Everest has at a location (client amend GP3). */
export type LocationType = "mu" | "office" | "service";

export interface PresenceLocation {
  id: string;
  name: Localized;
  /** Map position, degrees. */
  lon: number;
  lat: number;
  types: LocationType[];
  /** Manufacturing that is announced but not yet running (India, 2027). */
  muComing?: string;
  headOffice?: boolean;
  description: Localized;
  /** Address and phone lines, shown as given. */
  lines?: string[];
  email?: string;
}

/**
 * Where Everest manufactures, has offices and services coolers, as listed in
 * the client's Global Presence brief (Nov 2026):
 *
 *   MU       UAE (Sharjah, HQ), Saudi Arabia, Egypt, Sri Lanka; India from 2027
 *   Offices  UAE (head office), Egypt, Saudi Arabia, Sri Lanka, India, Ireland
 *   Service  Everest teams in the UAE, Egypt and Saudi Arabia; certified
 *            partners elsewhere (22+ locations across MENA)
 *
 * Contact lines beyond the head office are pending from the client; the
 * regional emails come from the existing market contacts.
 */
export const presenceLocations: PresenceLocation[] = [
  {
    id: "uae",
    name: { en: "United Arab Emirates", ar: "الإمارات العربية المتحدة" },
    lon: 55.4,
    lat: 25.35,
    types: ["mu", "office", "service"],
    headOffice: true,
    description: {
      en: "Group headquarters and flagship plant in Sharjah, where Everest began in 1981.",
      ar: "مقرّ المجموعة والمصنع الرئيسي في الشارقة، حيث بدأت إيفرست عام 1981.",
    },
    lines: ["Industrial Area 6, P.O. Box 5897, Sharjah", "Tel: +971 6 503 8333", "Factory Tel: +971 6 503 8200"],
    email: "everestmktg@everestindustrial.com",
  },
  {
    id: "ksa",
    name: { en: "Saudi Arabia", ar: "المملكة العربية السعودية" },
    lon: 46.7,
    lat: 24.7,
    types: ["mu", "office", "service"],
    description: {
      en: "In-Kingdom manufacturing and office, with Everest's own after-sales team.",
      ar: "تصنيع ومكتب داخل المملكة، مع فريق ما بعد البيع التابع لإيفرست.",
    },
    email: "ksa@everestindustrial.com",
  },
  {
    id: "egypt",
    name: { en: "Egypt", ar: "مصر" },
    lon: 31.2,
    lat: 30.05,
    types: ["mu", "office", "service"],
    description: {
      en: "Manufacturing plant and office serving Africa and Europe, with Everest's own after-sales team.",
      ar: "مصنع ومكتب يخدمان أفريقيا وأوروبا، مع فريق ما بعد البيع التابع لإيفرست.",
    },
    email: "egypt@everestindustrial.com",
  },
  {
    id: "sri-lanka",
    name: { en: "Sri Lanka", ar: "سريلانكا" },
    lon: 79.9,
    lat: 7.2,
    types: ["mu", "office"],
    description: {
      en: "Manufacturing plant and office in Katunayake, serving the subcontinent and Asia Pacific.",
      ar: "مصنع ومكتب في كاتوناياكي يخدمان شبه القارة الهندية ومنطقة آسيا والمحيط الهادئ.",
    },
    email: "srilanka@everestindustrial.com",
  },
  {
    id: "india",
    name: { en: "India", ar: "الهند" },
    lon: 78.5,
    lat: 22.5,
    types: ["office"],
    muComing: "2027",
    description: {
      en: "Office today; manufacturing coming next in 2027 through the Duwaji Family Joint Venture.",
      ar: "مكتب اليوم، والتصنيع قادم عام 2027 عبر المشروع المشترك لعائلة دويجي.",
    },
    email: "india@everestindustrial.com",
  },
  {
    id: "ireland",
    name: { en: "Ireland", ar: "أيرلندا" },
    lon: -6.3,
    lat: 53.35,
    types: ["office"],
    description: {
      en: "Everest office in Ireland.",
      ar: "مكتب إيفرست في أيرلندا.",
    },
  },
];
