/**
 * JestaOpportunityDetails — Detail screen (clean light mode)
 *
 * Props:
 *   opp           the selected opportunity (see src/data/opportunities.js)
 *   onBack        navigates back to the feed
 *   onJoin        navigates to JestaPending
 *   onOpenProfile opens volunteer/org public profile modal
 */
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight, Share2, Heart, Star, MapPin, Clock,
  CheckCircle2, Shield, Trophy, CalendarDays, Banknote, Users, HandHeart,
} from "lucide-react";
import { causeById, spotsLeft } from "../data/opportunities";
import { isPaid } from "../config/platform";

// ─── Palette (light mode) ─────────────────────────────────────────────────────
const VIOLET     = "#7c3aed";
const VIOLET_MID = "#7c3aed";
const GOLD       = "#d97706";
const GOLD_LT    = "#fef3c7";
const SLATE      = "#0f172a";
const MUTED      = "#64748b";
const BORDER     = "#ede9fe";

// ─── Hero: cause-themed illustration ─────────────────────────────────────────
function CauseHero({ cause }) {
  const [from, to] = cause.gradient;
  return (
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`, overflow: "hidden" }}>
      {[
        { size: 220, top: -60, right: -50, o: 0.22 },
        { size: 140, top: 120, left: -40,  o: 0.18 },
        { size: 90,  top: 30,  left: 60,   o: 0.14 },
      ].map((c, i) => (
        <div key={i} style={{ position: "absolute", width: c.size, height: c.size, borderRadius: "50%", background: "#fff", opacity: c.o, top: c.top, right: c.right, left: c.left }} />
      ))}
      <div style={{ position: "absolute", inset: "0 0 36px 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 220, damping: 16, delay: 0.1 }}
          style={{ fontSize: 96, lineHeight: 1, filter: "drop-shadow(0 10px 24px rgba(0,0,0,0.18))" }}>
          {cause.emoji}
        </motion.div>
      </div>
    </div>
  );
}

function Divider() {
  return <div style={{ height: 1, background: "#f1f5f9", margin: "18px 0" }} />;
}

function Chip({ icon: Icon, color = MUTED, children }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, color: "#475569", fontWeight: 500 }}>
      <Icon size={14} color={color} strokeWidth={2} />
      {children}
    </div>
  );
}

export default function JestaOpportunityDetails({ opp, onBack, onJoin, onOpenProfile }) {
  const [saved, setSaved] = useState(false);
  if (!opp) return null;

  const cause = causeById(opp.cause);
  const left  = spotsLeft(opp);
  const full  = left === 0;
  const paid  = isPaid(opp);
  const fillPct = Math.round(((opp.spotsTaken ?? 0) / (opp.spotsTotal || 1)) * 100);

  return (
    <div dir="rtl" style={{ fontFamily: "'Heebo','Segoe UI',system-ui,sans-serif", width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#fff" }}>
      {/* Hero */}
      <div style={{ position: "relative", height: 240, flexShrink: 0 }}>
        <CauseHero cause={cause} />
        <div style={{ position: "absolute", bottom: -1, left: 0, right: 0, height: 36, background: "#fff", borderRadius: "32px 32px 0 0", zIndex: 5 }} />
        <motion.button whileTap={{ scale: 0.9 }} onClick={onBack}
          style={{ position: "absolute", top: 48, right: 14, zIndex: 10, width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.92)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.2)" }}>
          <ArrowRight size={18} color={SLATE} strokeWidth={2.5} />
        </motion.button>
        <div style={{ position: "absolute", top: 48, left: 14, zIndex: 10, display: "flex", gap: 8 }}>
          {[
            { Icon: Share2, action: () => {} },
            { Icon: Heart,  action: () => setSaved((s) => !s), fill: saved },
          ].map(({ Icon, action, fill }, i) => (
            <motion.button key={i} whileTap={{ scale: 0.88 }} onClick={action}
              style={{ width: 36, height: 36, borderRadius: "50%", background: "rgba(255,255,255,0.92)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.2)" }}>
              <Icon size={16} strokeWidth={2} color={fill ? "#e11d48" : SLATE} fill={fill ? "#e11d48" : "none"} />
            </motion.button>
          ))}
        </div>
        <div style={{ position: "absolute", bottom: 44, right: 18, zIndex: 10, background: "rgba(255,255,255,0.92)", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 800, color: cause.color, boxShadow: "0 2px 10px rgba(0,0,0,0.12)" }}>
          {cause.emoji} {cause.label}
        </div>
      </div>

      {/* Scrollable content */}
      <div style={{ flex: 1, overflowY: "auto", background: "#fff" }}>
        <div style={{ padding: "6px 20px 108px" }}>
          <h1 style={{ fontSize: 21, fontWeight: 800, color: SLATE, lineHeight: 1.3, margin: "0 0 4px" }}>{opp.title}</h1>
          <div style={{ fontSize: 13.5, color: MUTED, fontWeight: 500, marginBottom: 14 }}>
            {paid ? "ג׳סטה בתשלום" : "התנדבות"} &bull; {opp.org}
          </div>

          {/* Stats banner */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1px 1fr 1px 1fr", border: `1px solid ${BORDER}`, borderRadius: 16, overflow: "hidden", marginBottom: 18 }}>
            <div style={{ padding: "12px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: SLATE }}>{opp.orgReviews ?? 0}</div>
              <div style={{ fontSize: 11, color: MUTED, fontWeight: 500, marginTop: 2 }}>ביקורות מתנדבים</div>
            </div>
            <div style={{ background: BORDER }} />
            <div style={{ padding: "12px 6px", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: full ? "#e11d48" : SLATE }}>{full ? "מלא" : left}</div>
              <div style={{ fontSize: 11, color: MUTED, fontWeight: 500, marginTop: 2 }}>מקומות פנויים</div>
            </div>
            <div style={{ background: BORDER }} />
            <div style={{ padding: "12px 8px", textAlign: "center" }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: SLATE }}>{opp.orgRating}</div>
              <div style={{ display: "flex", justifyContent: "center", gap: 1, marginTop: 3 }}>
                {[1,2,3,4,5].map((s) => <Star key={s} size={9} fill={s <= Math.round(opp.orgRating) ? GOLD : "#e2e8f0"} color={s <= Math.round(opp.orgRating) ? GOLD : "#e2e8f0"} />)}
              </div>
            </div>
          </div>

          {/* Spots progress */}
          <div style={{ marginBottom: 4 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: MUTED, fontWeight: 600, marginBottom: 6 }}>
              <span>{opp.spotsTaken} מתוך {opp.spotsTotal} מתנדבים כבר נרשמו</span>
              <span>{fillPct}%</span>
            </div>
            <div style={{ height: 7, borderRadius: 4, background: "#f1f5f9", overflow: "hidden" }}>
              <motion.div initial={{ width: 0 }} animate={{ width: `${fillPct}%` }} transition={{ duration: 0.9, ease: [0.25, 0, 0.2, 1] }}
                style={{ height: "100%", borderRadius: 4, background: `linear-gradient(90deg, ${cause.gradient[0]}, ${cause.color})` }} />
            </div>
          </div>

          <Divider />

          {/* Organization */}
          <div style={{ marginBottom: 6 }}>
            <motion.div whileTap={{ scale: 0.98 }}
              onClick={() => onOpenProfile?.("org", { name: `${opp.host?.name} / ${opp.org}`, business: opp.org, rating: opp.orgRating })}
              style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12, cursor: "pointer" }}>
              <div style={{ width: 54, height: 54, borderRadius: "50%", flexShrink: 0, background: `linear-gradient(135deg, ${cause.gradient[0]}, ${cause.color})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, border: "2.5px solid #ede9fe", boxShadow: "0 4px 16px rgba(124,58,237,0.15)" }}>{opp.host?.emoji ?? "🤝"}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15.5, fontWeight: 800, color: SLATE, lineHeight: 1.3 }}>רכז/ת: {opp.host?.name} / {opp.org}</div>
                <div style={{ fontSize: 12.5, color: MUTED, fontWeight: 500, marginTop: 2 }}>ארגון פעיל בג׳סטה</div>
                <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 5 }}>
                  <CheckCircle2 size={12} color="#059669" strokeWidth={2.5} />
                  <span style={{ fontSize: 11.5, color: "#059669", fontWeight: 700 }}>ארגון מאומת</span>
                </div>
              </div>
              <div style={{ fontSize: 11, color: VIOLET, fontWeight: 700, background: "#ede9fe", padding: "4px 9px", borderRadius: 20, flexShrink: 0 }}>פרופיל ›</div>
            </motion.div>
          </div>

          <Divider />

          <div style={{ marginBottom: 4 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: SLATE, marginBottom: 12 }}>פרטי ההתנדבות</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <Chip icon={Clock}        color={VIOLET_MID}>{opp.time} &bull; {opp.durationHours} שעות</Chip>
              <Chip icon={MapPin}       color={VIOLET_MID}>{opp.org} &bull; {opp.dist}</Chip>
              <Chip icon={CalendarDays} color={VIOLET_MID}>חד-פעמי &bull; אפשר להצטרף שוב</Chip>
              {opp.minAge && <Chip icon={Users} color={VIOLET_MID}>מגיל {opp.minAge} ומעלה</Chip>}
              {paid && <Chip icon={Banknote} color={VIOLET_MID}>₪{opp.compensation.hourly} לשעה</Chip>}
            </div>
          </div>

          <Divider />

          <div style={{ marginBottom: 4 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: SLATE, marginBottom: 10 }}>מה עושים?</div>
            <div style={{ fontSize: 13.5, color: "#475569", lineHeight: 1.7, fontWeight: 400 }}>{opp.description}</div>
          </div>

          {opp.includes?.length > 0 && (
            <>
              <Divider />
              <div style={{ marginBottom: 4 }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: SLATE, marginBottom: 10 }}>מה מקבלים?</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  {opp.includes.map((text, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "#334155", fontWeight: 500 }}>
                      <CheckCircle2 size={15} color="#059669" strokeWidth={2} style={{ flexShrink: 0 }} />
                      {text}
                    </div>
                  ))}
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, color: "#334155", fontWeight: 500 }}>
                    <Shield size={15} color={VIOLET_MID} strokeWidth={2} style={{ flexShrink: 0 }} />
                    סביבה בטוחה ומלווה
                  </div>
                </div>
              </div>
            </>
          )}

          <Divider />

          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 0.4 }}
            style={{ display: "flex", alignItems: "center", gap: 12, background: GOLD_LT, borderRadius: 14, padding: "13px 14px", border: "1px solid #fde68a" }}>
            <Trophy size={20} color={GOLD} strokeWidth={2} style={{ flexShrink: 0 }} />
            <div style={{ fontSize: 13, color: "#92400e", fontWeight: 500, lineHeight: 1.5 }}>
              <span style={{ fontWeight: 800 }}>+{opp.durationHours} שעות התנדבות </span>
              יתווספו לפרופיל שלך אחרי שהארגון יאשר את ההגעה.
            </div>
          </motion.div>
        </div>
      </div>

      {/* Sticky bottom bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 30, delay: 0.12 }}
        style={{
          position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 50,
          background: "#fff", borderTop: "1px solid #f1f5f9",
          boxShadow: "0 -4px 24px rgba(124,58,237,0.08)",
          padding: "12px 18px 20px",
          display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12,
        }}
      >
        <div style={{ flexShrink: 0 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 3 }}>
            <span style={{ fontSize: 19, fontWeight: 900, color: SLATE }}>{opp.durationHours}</span>
            <span style={{ fontSize: 12.5, color: MUTED, fontWeight: 500 }}> שעות</span>
          </div>
          <div style={{ fontSize: 11.5, color: full ? "#e11d48" : MUTED, fontWeight: full ? 700 : 500, marginTop: 1 }}>
            {full ? "אין מקומות פנויים" : `נשארו ${left} מקומות`}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 4 }}>
            <CheckCircle2 size={11} color="#059669" strokeWidth={2.5} />
            <span style={{ fontSize: 10.5, color: "#059669", fontWeight: 600 }}>אפשר לבטל עד שעתיים לפני</span>
          </div>
        </div>

        <motion.button
          whileTap={full ? {} : { scale: 0.95 }}
          whileHover={full ? {} : { scale: 1.02 }}
          disabled={full}
          onClick={() => !full && onJoin?.(opp)}
          style={{
            flex: 1, padding: "14px 10px", borderRadius: 50, border: "none",
            background: full ? "#e2e8f0" : "linear-gradient(135deg, #9333ea 0%, #ec4899 100%)",
            color: full ? MUTED : "#fff", fontSize: 15.5, fontWeight: 900,
            cursor: full ? "not-allowed" : "pointer", fontFamily: "inherit", letterSpacing: 0.2,
            boxShadow: full ? "none" : "0 6px 22px rgba(147,51,234,0.38)",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            position: "relative", overflow: "hidden",
          }}
        >
          {!full && (
            <motion.div
              aria-hidden="true"
              style={{
                position: "absolute", top: 0, left: 0,
                width: "45%", height: "100%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.32), transparent)",
                transform: "skewX(-18deg)",
                pointerEvents: "none",
              }}
              animate={{ left: ["-50%", "160%"] }}
              transition={{ duration: 1.3, repeat: Infinity, repeatDelay: 2.5, ease: "easeInOut" }}
            />
          )}
          <span style={{ display: "flex", alignItems: "center", gap: 6, position: "relative", zIndex: 1 }}>
            {full ? "הרשמה סגורה" : <><HandHeart size={16} /> אני מתנדב/ת!</>}
          </span>
        </motion.button>
      </motion.div>
    </div>
  );
}
