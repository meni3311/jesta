/**
 * JestaSidebar — RTL navigation drawer with Volunteer / Organization mode switch
 */
import { useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import {
  X, CalendarDays, Award, UserCog, MessageSquare,
  ChevronLeft, HandHeart, BarChart3, PlusCircle, FileText,
} from "lucide-react";
import { BRAND } from "../config/platform";

// ─── Tokens (light mode) ──────────────────────────────────────────────────────
const SURFACE  = "#ffffff";
const BORDER   = "#f1f0fb";
const MUTED    = "#94a3b8";
const GOLD     = "#d97706";
const GOLD_LT  = "#fef3c7";
const VIOLET   = "#7c3aed";
const VIOLET_L = "#f5f3ff";
const SLATE    = "#0f172a";

function Divider() {
  return <div style={{ height: 1, background: BORDER, margin: "6px 0" }} />;
}

function LevelBar({ pct = 72 }) {
  return (
    <div style={{ marginTop: 10 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 }}>
        <span style={{ fontSize: 11.5, fontWeight: 800, color: GOLD }}>🏆 מתנדב/ת זהב</span>
        <span style={{ fontSize: 10.5, color: MUTED, fontWeight: 500 }}>{pct}%</span>
      </div>
      <div style={{ height: 6, borderRadius: 3, background: "#f1f5f9", overflow: "hidden" }}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.1, delay: 0.3, ease: [0.25, 0, 0.2, 1] }}
          style={{ height: "100%", borderRadius: 3, background: "linear-gradient(90deg,#a78bfa,#fbbf24)" }}
        />
      </div>
      <div style={{ fontSize: 10.5, color: MUTED, fontWeight: 500, marginTop: 5 }}>עוד 12 שעות לרמת יהלום 💎</div>
    </div>
  );
}

function NavItem({ icon: Icon, label, sub, badge, accentColor, onClick = () => {} }) {
  const iconBg  = accentColor ? `${accentColor}18` : VIOLET_L;
  const iconClr = accentColor ?? VIOLET;
  return (
    <motion.button
      whileHover={{ x: -4, backgroundColor: "#f8f7ff" }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      style={{ width: "100%", display: "flex", alignItems: "center", gap: 13, padding: "11px 14px", borderRadius: 14, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "right", transition: "background 0.15s" }}
    >
      <div style={{ width: 38, height: 38, borderRadius: 12, flexShrink: 0, background: iconBg, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        <Icon size={17} color={iconClr} strokeWidth={2} />
        {badge && (
          <div style={{ position: "absolute", top: -3, left: -3, width: 13, height: 13, borderRadius: "50%", background: "#f97316", border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 7, fontWeight: 900, color: "#fff" }}>{badge}</div>
        )}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: SLATE, lineHeight: 1.3 }}>{label}</div>
        {sub && <div style={{ fontSize: 11.5, color: MUTED, fontWeight: 500, marginTop: 2 }}>{sub}</div>}
      </div>
      <ChevronLeft size={15} color="#cbd5e1" strokeWidth={2} style={{ flexShrink: 0 }} />
    </motion.button>
  );
}

function ModeToggle({ isOrg, onToggle }) {
  return (
    <LayoutGroup id="sidebar-mode">
      <div style={{ display: "flex", background: "#f1f5f9", borderRadius: 50, padding: 4, border: "1px solid #e2e8f0", margin: "0 0 6px" }}>
        {[
          { key: false, label: "מתנדב/ת 🙋" },
          { key: true,  label: "ארגון 🏢" },
        ].map(({ key, label }) => (
          <button key={String(key)} onClick={() => onToggle(key)}
            style={{ flex: 1, padding: "8px 6px", borderRadius: 50, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", fontSize: 12.5, fontWeight: 700, color: isOrg === key ? "#fff" : MUTED, position: "relative", zIndex: 1, transition: "color 0.2s" }}>
            {isOrg === key && (
              <motion.div layoutId="mode-pill"
                style={{ position: "absolute", inset: 0, borderRadius: 50, zIndex: -1, background: isOrg ? "linear-gradient(135deg,#d97706,#92400e)" : "linear-gradient(135deg,#9333ea,#ec4899)", boxShadow: isOrg ? "0 4px 14px rgba(217,119,6,0.35)" : "0 4px 14px rgba(147,51,234,0.35)" }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
            {label}
          </button>
        ))}
      </div>
    </LayoutGroup>
  );
}

function VolunteerNav({ onGoToSchedule }) {
  return (
    <motion.div key="volunteer-nav" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.22 }}>
      <NavItem icon={CalendarDays} label="ההתנדבויות שלי" sub="2 התנדבויות השבוע" badge="2" onClick={onGoToSchedule} />
      <NavItem icon={Award}        label="שעות ואישורי התנדבות" sub="38 שעות נצברו עד כה" />
      <NavItem icon={UserCog}      label="הגדרות פרופיל ואימות" sub="עדכון תמונה ופרטים" />
    </motion.div>
  );
}

function OrgNav({ onGoToDashboard, onOpenCreate }) {
  return (
    <motion.div key="org-nav" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.22 }}>
      <NavItem icon={BarChart3}  label="דאשבורד וסטטיסטיקות" sub="2 התנדבויות פעילות כעת" accentColor="#d97706" onClick={onGoToDashboard} />
      <NavItem icon={PlusCircle} label="פרסום התנדבות חדשה"  sub="הוספת התנדבות למפה"      accentColor="#059669" onClick={onOpenCreate} />
      <NavItem icon={FileText}   label="דוחות שעות ואישורים" sub="312 שעות נתרמו החודש"   accentColor="#0369a1" />
    </motion.div>
  );
}

export default function JestaSidebar({ isOpen, onClose, onGoToSchedule, onOpenCreateModal, onGoToOrgDashboard, onOpenProfile }) {
  const [isOrg, setIsOrg] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div key="backdrop"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.28 }}
            onClick={onClose}
            style={{ position: "absolute", inset: 0, zIndex: 5000, background: "rgba(15,23,42,0.45)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)" }}
          />
          <motion.div key="panel" dir="rtl"
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "83%", zIndex: 5001, background: SURFACE, borderLeft: `1px solid ${BORDER}`, borderRadius: "0 0 0 28px", display: "flex", flexDirection: "column", overflow: "hidden", fontFamily: "'Heebo','Segoe UI',system-ui,sans-serif", boxShadow: "-12px 0 48px rgba(109,40,217,0.12)" }}
          >
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: isOrg ? "radial-gradient(circle,rgba(217,119,6,0.08) 0%,transparent 70%)" : "radial-gradient(circle,rgba(147,51,234,0.10) 0%,transparent 70%)", pointerEvents: "none", transition: "background 0.5s" }} />

            <div style={{ padding: "52px 20px 16px", position: "relative" }}>
              <motion.button whileTap={{ scale: 0.88 }} onClick={onClose}
                style={{ position: "absolute", top: 16, left: 16, width: 32, height: 32, borderRadius: "50%", background: "#f1f5f9", border: "1px solid #e2e8f0", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                <X size={15} color={MUTED} strokeWidth={2.5} />
              </motion.button>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 14, marginBottom: 4 }}>
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <motion.div animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.2, 0.5] }} transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    style={{ position: "absolute", inset: -4, borderRadius: "50%", border: `2px solid ${isOrg ? "rgba(217,119,6,0.4)" : "rgba(147,51,234,0.4)"}`, transition: "border-color 0.4s" }} />
                  <motion.div whileTap={{ scale: 0.92 }} onClick={() => onOpenProfile?.(isOrg ? "org" : "volunteer")}
                    style={{ width: 64, height: 64, borderRadius: "50%", background: isOrg ? "linear-gradient(135deg,#fbbf24,#d97706)" : "linear-gradient(135deg,#a78bfa,#7c3aed)", border: `2.5px solid ${isOrg ? "#fbbf24" : VIOLET}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, boxShadow: `0 4px 20px ${isOrg ? "rgba(217,119,6,0.25)" : "rgba(124,58,237,0.25)"}`, cursor: "pointer" }}>
                    {isOrg ? "🐾" : "🧑"}
                  </motion.div>
                  <div style={{ position: "absolute", bottom: 2, left: 2, width: 12, height: 12, borderRadius: "50%", background: "#4ade80", border: "2px solid #fff" }} />
                </div>
                <div style={{ flex: 1, paddingTop: 4 }}>
                  <div style={{ fontSize: 17, fontWeight: 900, color: SLATE, lineHeight: 1.25, marginBottom: 4 }}>{isOrg ? "דנה לוי" : "יובל כהן"}</div>
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: GOLD_LT, border: "1px solid #fde68a", borderRadius: 20, padding: "3px 10px" }}>
                    <span style={{ fontSize: 12, fontWeight: 800, color: GOLD }}>{isOrg ? "🏢 ארגון מאומת" : "4.9 ⭐"}</span>
                    <span style={{ fontSize: 11, color: "#92400e", fontWeight: 500, opacity: 0.7 }}>{isOrg ? "מקלט החיות השכונתי" : "38 שעות"}</span>
                  </div>
                </div>
              </div>
              {!isOrg && <LevelBar pct={72} />}
            </div>

            <Divider />
            <div style={{ padding: "4px 14px 6px" }}>
              <ModeToggle isOrg={isOrg} onToggle={setIsOrg} />
            </div>
            <Divider />

            <div style={{ padding: "4px 10px", flex: 1, overflowY: "auto" }}>
              <AnimatePresence mode="wait">
                {isOrg
                  ? <OrgNav key="org" onGoToDashboard={() => { onGoToOrgDashboard?.(); onClose(); }} onOpenCreate={() => { onOpenCreateModal?.(); onClose(); }} />
                  : <VolunteerNav key="volunteer"   onGoToSchedule={() => { onGoToSchedule?.(); onClose(); }} />
                }
              </AnimatePresence>
              <Divider />
              <div style={{ padding: "10px 4px 6px" }}>
                <motion.button whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.97 }}
                  onClick={() => { if (isOrg) { onGoToOrgDashboard?.(); } else { onOpenCreateModal?.(); } onClose(); }}
                  style={{ width: "100%", padding: "15px 20px", borderRadius: 50, border: "none", background: isOrg ? "linear-gradient(135deg,#d97706 0%,#92400e 100%)" : "linear-gradient(135deg,#9333ea 0%,#ec4899 100%)", color: "#fff", fontSize: 14.5, fontWeight: 900, cursor: "pointer", fontFamily: "inherit", letterSpacing: 0.1, boxShadow: isOrg ? "0 6px 24px rgba(217,119,6,0.35)" : "0 6px 24px rgba(147,51,234,0.35)", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, position: "relative", overflow: "hidden", transition: "background 0.35s, box-shadow 0.35s" }}>
                  <motion.div animate={{ x: ["-120%","220%"] }} transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.8, ease: "easeInOut" }}
                    style={{ position: "absolute", top: 0, left: 0, width: "45%", height: "100%", background: "linear-gradient(90deg,transparent,rgba(255,255,255,0.14),transparent)", pointerEvents: "none" }} />
                  <HandHeart size={16} color="rgba(255,255,255,0.9)" strokeWidth={2} />
                  <span>{isOrg ? "דאשבורד ארגון 📊" : "מנהלים ארגון? פרסמו התנדבות 🤝"}</span>
                </motion.button>
              </div>
            </div>

            <div style={{ padding: "10px 14px 24px" }}>
              <Divider />
              <motion.button whileHover={{ x: -3 }} whileTap={{ scale: 0.97 }}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: "11px 8px", borderRadius: 12, border: "none", background: "transparent", cursor: "pointer", fontFamily: "inherit", textAlign: "right" }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, flexShrink: 0, background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <MessageSquare size={16} color={MUTED} strokeWidth={2} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: MUTED }}>עזרה ותמיכה ב-WhatsApp 💬</div>
                </div>
              </motion.button>
              <div style={{ textAlign: "left", marginTop: 8 }}>
                <span style={{ fontSize: 10, color: "#cbd5e1", fontWeight: 500 }}>Jesta {BRAND.version}</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
