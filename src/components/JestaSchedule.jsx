import { motion } from "framer-motion";
import { ArrowRight, Calendar, Clock, MapPin, CheckCircle2, Star, MessageCircle } from "lucide-react";

const SLATE  = "#0f172a";
const MUTED  = "#64748b";
const VIOLET = "#7c3aed";
const GOLD   = "#d97706";

// Mock: the volunteer's upcoming sign-ups. "v-1" is the one the org can approve
// from the org dashboard, so the two screens stay in sync in the demo.
const SIGNUPS = [
  {
    id: "v-1",
    org: "מקלט החיות השכונתי",
    title: "טיול ומשחק עם כלבים",
    date: "היום",
    time: "16:00-19:00",
    hours: 3,
    dist: "1.2 ק\"מ",
    emoji: "🐾",
    color: "#d97706",
  },
  {
    id: "v-2",
    org: "בית האבות נווה שלום",
    title: "ערב משחקים ושירה",
    date: "מחר",
    time: "17:00-19:00",
    hours: 2,
    dist: "700 מטר",
    emoji: "👵",
    color: "#db2777",
  },
];

function SignupCard({ signup, isApproved, onApprove, onOpenChat }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 28 }}
      style={{ background: "#fff", borderRadius: 20, border: "1px solid #ede9fe",
        boxShadow: "0 2px 12px rgba(124,58,237,0.07)", padding: "16px", marginBottom: 12 }}>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
        <div style={{ width: 48, height: 48, borderRadius: 14,
          background: signup.color + "18",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 22, flexShrink: 0 }}>
          {signup.emoji}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: SLATE }}>{signup.title}</div>
          <div style={{ fontSize: 12, color: VIOLET, fontWeight: 700, marginTop: 2 }}>
            {signup.org}
          </div>
        </div>
        <div style={{ textAlign: "left" }}>
          <div style={{ fontSize: 16, fontWeight: 900, color: "#5b21b6" }}>
            +{signup.hours}
          </div>
          <div style={{ fontSize: 10.5, color: MUTED, fontWeight: 500 }}>שעות</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4,
          fontSize: 12, color: MUTED, fontWeight: 500 }}>
          <Calendar size={12} color="#c4b5fd" strokeWidth={2} /> {signup.date}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4,
          fontSize: 12, color: MUTED, fontWeight: 500 }}>
          <Clock size={12} color="#c4b5fd" strokeWidth={2} /> {signup.time}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 4,
          fontSize: 12, color: MUTED, fontWeight: 500 }}>
          <MapPin size={12} color="#c4b5fd" strokeWidth={2} /> {signup.dist}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between",
        paddingTop: 10, borderTop: "1px solid #f1f0fb" }}>
        <div style={{ fontSize: 12, color: MUTED, fontWeight: 500 }}>
          {isApproved ? "ההגעה אושרה" : "ממתין לאישור הגעה"}
        </div>
        {signup.id === "v-1" && (
          isApproved ? (
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 4,
                background: "#f0fdf4", border: "1px solid #bbf7d0",
                borderRadius: 20, padding: "5px 12px" }}>
                <CheckCircle2 size={13} color="#059669" strokeWidth={2.5} />
                <span style={{ fontSize: 12, fontWeight: 700, color: "#059669" }}>אושר!</span>
              </div>
              <motion.button whileTap={{ scale: 0.9 }}
                onClick={() => onOpenChat?.({
                  volunteerId:    signup.id,
                  volunteerName:  "יובל כהן",
                  volunteerEmoji: "🧑",
                  orgName:        signup.org,
                  orgEmoji:       signup.emoji,
                  title:          signup.org + " - " + signup.title,
                  status:        "approved",
                })}
                style={{ width: 34, height: 34, borderRadius: "50%", background: "#ede9fe",
                  border: "none", display: "flex", alignItems: "center",
                  justifyContent: "center", cursor: "pointer", flexShrink: 0 }}>
                <MessageCircle size={16} color={VIOLET} strokeWidth={2} />
              </motion.button>
            </div>
          ) : (
            <motion.button whileTap={{ scale: 0.95 }} onClick={onApprove}
              style={{ background: "linear-gradient(135deg,#9333ea,#ec4899)", color: "#fff",
                border: "none", borderRadius: 20, padding: "6px 14px", fontSize: 12,
                fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
                boxShadow: "0 3px 10px rgba(147,51,234,0.3)" }}>
              אשר הגעה ✓
            </motion.button>
          )
        )}
      </div>
    </motion.div>
  );
}

export default function JestaSchedule({ onBack, isApproved, onLocalApprove, onOpenChat }) {
  return (
    <div dir="rtl" style={{ fontFamily: "'Heebo','Segoe UI',system-ui,sans-serif",
      width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f8f7ff" }}>

      {/* Header */}
      <div style={{ background: "#fff", padding: "48px 18px 16px",
        borderBottom: "1px solid #ede9fe", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 4 }}>
          <motion.button whileTap={{ scale: 0.9 }} onClick={onBack}
            style={{ width: 36, height: 36, borderRadius: "50%", background: "#f1f5f9",
              border: "none", display: "flex", alignItems: "center",
              justifyContent: "center", cursor: "pointer" }}>
            <ArrowRight size={18} color={SLATE} strokeWidth={2.5} />
          </motion.button>
          <div>
            <div style={{ fontSize: 20, fontWeight: 900, color: SLATE }}>ההתנדבויות שלי 💜</div>
            <div style={{ fontSize: 13, color: MUTED, fontWeight: 500 }}>2 התנדבויות השבוע</div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr",
        background: "#fff", borderBottom: "1px solid #ede9fe", flexShrink: 0 }}>
        {[
          { label: "התנדבויות", value: "2", sub: "השבוע" },
          { label: "שעות", value: "38", sub: "שנצברו" },
          { label: "דירוג", value: "4.9 ⭐", sub: "ממוצע" },
        ].map((s, i) => (
          <div key={i} style={{ padding: "12px 8px", textAlign: "center",
            borderLeft: i > 0 ? "1px solid #f1f0fb" : "none" }}>
            <div style={{ fontSize: 16, fontWeight: 900, color: SLATE }}>{s.value}</div>
            <div style={{ fontSize: 10.5, color: MUTED, fontWeight: 500 }}>
              {s.label} {s.sub}
            </div>
          </div>
        ))}
      </div>

      {/* Signups list */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 14px 24px" }}>
        <div style={{ fontSize: 13, fontWeight: 700, color: MUTED, marginBottom: 10,
          textTransform: "uppercase", letterSpacing: 0.5 }}>
          קרובות
        </div>
        {SIGNUPS.map((signup) => (
          <SignupCard key={signup.id} signup={signup}
            isApproved={signup.id === "v-1" ? isApproved : false}
            onApprove={signup.id === "v-1" ? onLocalApprove : undefined}
            onOpenChat={onOpenChat} />
        ))}

        {/* Level progress */}
        <div style={{ background: "#fff", borderRadius: 20, border: "1px solid #ede9fe",
          padding: "16px", marginTop: 8 }}>
          <div style={{ display: "flex", justifyContent: "space-between",
            alignItems: "center", marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 800, color: GOLD }}>🏆 מתנדב/ת זהב</span>
            <span style={{ fontSize: 12, color: MUTED }}>72%</span>
          </div>
          <div style={{ height: 8, borderRadius: 4, background: "#f1f5f9", overflow: "hidden" }}>
            <motion.div initial={{ width: 0 }} animate={{ width: "72%" }}
              transition={{ duration: 1.2, ease: [0.25, 0, 0.2, 1] }}
              style={{ height: "100%", borderRadius: 4,
                background: "linear-gradient(90deg,#a78bfa,#fbbf24)" }} />
          </div>
          <div style={{ fontSize: 11, color: MUTED, marginTop: 6 }}>
            עוד 12 שעות לרמת מתנדב/ת יהלום 💎
          </div>
        </div>
      </div>
    </div>
  );
}
