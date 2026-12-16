/**
 * Seed data for the prototype. Everything here is mock data that a backend
 * (e.g. Supabase tables `organizations`, `listings`, `applications`) will
 * replace later. Field names are chosen to map 1:1 onto those tables.
 */
import { LISTING_TYPES } from "../config/platform";

// ─── Causes (categories) ──────────────────────────────────────────────────────
export const CAUSES = [
  { id: "animals",     label: "בעלי חיים",   emoji: "🐾", color: "#d97706", gradient: ["#fde68a", "#f59e0b"] },
  { id: "elderly",     label: "גיל הזהב",    emoji: "👵", color: "#db2777", gradient: ["#fbcfe8", "#ec4899"] },
  { id: "food",        label: "מזון וסיוע",  emoji: "🥫", color: "#ea580c", gradient: ["#fed7aa", "#f97316"] },
  { id: "environment", label: "סביבה",       emoji: "🌱", color: "#059669", gradient: ["#bbf7d0", "#10b981"] },
  { id: "kids",        label: "ילדים ונוער", emoji: "🧒", color: "#2563eb", gradient: ["#bfdbfe", "#3b82f6"] },
  { id: "community",   label: "קהילה",       emoji: "🤝", color: "#7c3aed", gradient: ["#ddd6fe", "#8b5cf6"] },
];

export const causeById = (id) =>
  CAUSES.find((c) => c.id === id) ?? CAUSES[CAUSES.length - 1];

export const spotsLeft = (o) => Math.max(0, (o.spotsTotal ?? 0) - (o.spotsTaken ?? 0));

// ─── Opportunities ────────────────────────────────────────────────────────────
export const INITIAL_OPPORTUNITIES = [
  {
    id: 1, type: LISTING_TYPES.VOLUNTEER, compensation: null,
    org: "מקלט החיות השכונתי", orgRating: 4.9, orgReviews: 186,
    host: { name: "דנה", emoji: "👩‍🦰" },
    title: "טיול ומשחק עם כלבים מהמקלט",
    cause: "animals",
    description: "להוציא כלבים לטיול בפארק הסמוך, לשחק איתם ולעזור בהאכלה. הכלבים מחכים לבית חם, וכל טיול עוזר להם להירגע ולהתרגל לאנשים. אין צורך בניסיון, נדריך אתכם במקום 🐶",
    time: "היום, 16:00–19:00", durationHours: 3, dist: '1.2 ק"מ',
    spotsTotal: 6, spotsTaken: 4, minAge: 14,
    includes: ["אישור שעות התנדבות", "הדרכה במקום", "כיבוד קל"],
    lat: 32.0711, lng: 34.8213,
  },
  {
    id: 2, type: LISTING_TYPES.VOLUNTEER, compensation: null,
    org: "בית האבות נווה שלום", orgRating: 4.8, orgReviews: 92,
    host: { name: "משה", emoji: "👨‍🦳" },
    title: "ערב משחקים ושירה עם הדיירים",
    cause: "elderly",
    description: "מצטרפים לערב של משחקי קופסה, שירה ושיחה עם דיירי בית האבות. הם מאוד מחכים לביקורים, ושעתיים איתכם עושות להם את השבוע.",
    time: "מחר, 17:00–19:00", durationHours: 2, dist: "700 מטר ממך",
    spotsTotal: 8, spotsTaken: 3, minAge: 13,
    includes: ["אישור שעות התנדבות", "מתאים למחויבות אישית"],
    lat: 31.9774, lng: 34.7787,
  },
  {
    id: 3, type: LISTING_TYPES.VOLUNTEER, compensation: null,
    org: "בנק המזון הקהילתי", orgRating: 4.7, orgReviews: 240,
    host: { name: "יעל", emoji: "👩" },
    title: "אריזת סלי מזון למשפחות",
    cause: "food",
    description: "אורזים סלי מזון למשפחות בשכונה לקראת סוף השבוע. עבודת צוות, מוזיקה טובה והרבה אנרגיה.",
    time: "יום שישי, 09:00–13:00", durationHours: 4, dist: "דרך מנחם בגין, ת״א",
    spotsTotal: 20, spotsTaken: 11, minAge: 12,
    includes: ["אישור שעות התנדבות", "ארוחת בוקר", "מתאים לקבוצות"],
    lat: 32.0731, lng: 34.7920,
  },
  {
    id: 4, type: LISTING_TYPES.VOLUNTEER, compensation: null,
    org: "הגינה הקהילתית פלורנטין", orgRating: 4.6, orgReviews: 41,
    host: { name: "עומר", emoji: "🧔" },
    title: "שתילה וטיפוח ערוגות",
    cause: "environment",
    description: "שותלים ירקות ותבלינים, מנכשים עשבים ומשקים. מתאים למי שאוהב לעבוד בחוץ ולראות דברים צומחים 🌿",
    time: "שבת, 08:00–11:00", durationHours: 3, dist: '2.1 ק"מ',
    spotsTotal: 10, spotsTaken: 2, minAge: 10,
    includes: ["כלי עבודה במקום", "מתאים למשפחות"],
    lat: 32.0560, lng: 34.7700,
  },
  {
    id: 5, type: LISTING_TYPES.VOLUNTEER, compensation: null,
    org: "מועדונית הילדים יפו", orgRating: 4.9, orgReviews: 63,
    host: { name: "רותם", emoji: "👩‍🏫" },
    title: "עזרה בשיעורי בית לילדי יסודי",
    cause: "kids",
    description: "עוזרים לילדים בכיתות ב׳–ו׳ בשיעורי בית ובקריאה, ואחר כך משחקים איתם בחצר. התחייבות לפעם בשבוע עדיפה, אבל אפשר גם חד-פעמי.",
    time: "ראשון, 15:00–17:00", durationHours: 2, dist: '3 ק"מ',
    spotsTotal: 5, spotsTaken: 4, minAge: 15,
    includes: ["אישור שעות התנדבות", "מתאים למחויבות אישית", "ליווי רכזת"],
    lat: 32.0500, lng: 34.7560,
  },
];
