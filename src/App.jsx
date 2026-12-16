import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

import { INITIAL_OPPORTUNITIES } from "./data/opportunities";
import { ROLES }                 from "./config/platform";
import JestaOpportunitiesFeed    from "./components/JestaOpportunitiesFeed";
import JestaOpportunityDetails   from "./components/JestaOpportunityDetails";
import JestaPending              from "./components/JestaPending";
import JestaSchedule             from "./components/JestaSchedule";
import JestaOrgDashboard         from "./components/JestaOrgDashboard";
import JestaSidebar              from "./components/JestaSidebar";
import JestaCreateModal          from "./components/JestaCreateModal";
import JestaPublicProfile        from "./components/JestaPublicProfile";
import JestaChat                 from "./components/JestaChat";
import JestaChatInbox, { TOTAL_UNREAD } from "./components/JestaChatInbox";

const slide = {
  enterLeft:  { x: "-100%", opacity: 0 },
  enterRight: { x: "100%",  opacity: 0 },
  center:     { x: 0,       opacity: 1 },
  exitLeft:   { x: "-100%", opacity: 0 },
  exitRight:  { x: "100%",  opacity: 0 },
};
const slideUp = {
  enter:  { y: "60%", opacity: 0 },
  center: { y: 0,     opacity: 1 },
  exit:   { y: "60%", opacity: 0 },
};
const tx   = { type: "tween",  ease: [0.32, 0, 0.1, 1], duration: 0.38 };
const txUp = { type: "spring", stiffness: 320, damping: 34 };

export default function App() {
  const [opps, setOpps] = useState(INITIAL_OPPORTUNITIES);

  // Demo link between screens: approving volunteer "v-1" on the org dashboard
  // marks the matching sign-up as approved on the volunteer's schedule.
  const [approvedVolunteerIds, setApprovedVolunteerIds] = useState(new Set());
  const approveVolunteer = (volunteerId) =>
    setApprovedVolunteerIds((prev) => new Set([...prev, volunteerId]));
  const demoSignupApproved = approvedVolunteerIds.has("v-1");

  const [screen,   setScreen]   = useState("feed");
  const [selected, setSelected] = useState(null);
  const [dir,      setDir]      = useState(1);

  const [sidebarOpen,     setSidebarOpen]     = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);

  const [profileModal, setProfileModal] = useState({ isOpen: false, type: ROLES.VOLUNTEER, data: null });

  const [chatModal, setChatModal]   = useState({ isOpen: false, contract: null, viewerRole: ROLES.VOLUNTEER });
  const [inboxOpen, setInboxOpen]   = useState(false);

  const openChat  = (contract, viewerRole = ROLES.VOLUNTEER) =>
    setChatModal({ isOpen: true, contract, viewerRole });
  const closeChat = () => setChatModal((p) => ({ ...p, isOpen: false }));

  // Opening a conversation from the inbox passes the full convo object as contract
  const openChatFromInbox = (convo, viewerRole) =>
    setChatModal({ isOpen: true, contract: { ...convo, status: convo.status }, viewerRole });

  const openProfile = (typeOrData, extraData = null) => {
    if (typeof typeOrData === "string") {
      setProfileModal({ isOpen: true, type: typeOrData, data: extraData });
    } else {
      const type = typeOrData?.type ?? ROLES.VOLUNTEER;
      setProfileModal({ isOpen: true, type, data: typeOrData });
    }
  };
  const closeProfile = () => setProfileModal((p) => ({ ...p, isOpen: false }));

  const goTo = (scr, opp = null, direction = 1) => {
    setSelected(opp); setDir(direction); setScreen(scr); setSidebarOpen(false);
  };
  const goToDetails      = (opp) => goTo("details", opp, 1);
  const goToPending      = (opp) => goTo("pending", opp, 1);
  const goToSchedule     = ()    => goTo("schedule", null, 1);
  const goToOrgDashboard = ()    => goTo("org-dashboard", null, 1);
  const goBack                = ()    => goTo("feed", null, -1);

  const handlePublish = (newOpp) => {
    setOpps((prev) => [newOpp, ...prev]);
    setSidebarOpen(false);
    setScreen("feed");
  };
  const handleOpenCreate = () => {
    setSidebarOpen(false);
    setTimeout(() => setCreateModalOpen(true), 280);
  };

  const pushEnter = dir === -1 ? slide.enterRight : slide.enterLeft;
  const pushExit  = dir === 1  ? slide.exitLeft   : slide.exitRight;

  // Hide FAB when chat or inbox is open, and on screens with their own bottom CTA
  const showFab = !chatModal.isOpen && !inboxOpen && !sidebarOpen
    && screen !== "details" && screen !== "pending";

  return (
    <div style={{
      display: "flex", justifyContent: "center", alignItems: "flex-start",
      minHeight: "100vh", background: "#06030f", padding: "24px 0", overflow: "hidden",
    }}>
      <div style={{
        width: 360, height: 780, borderRadius: 44, overflow: "hidden",
        position: "relative", border: "1.5px solid #1e1040",
        boxShadow: "0 0 0 7px #0d0824, 0 40px 80px rgba(0,0,0,0.8)",
      }}>
        <AnimatePresence mode="wait" initial={false}>

          {screen === "feed" && (
            <motion.div key="feed" style={{ position: "absolute", inset: 0 }}
              initial={pushEnter} animate={slide.center} exit={pushExit} transition={tx}>
              <JestaOpportunitiesFeed opps={opps} onSelect={goToDetails}
                onOpenSidebar={() => setSidebarOpen(true)} onOpenProfile={openProfile} />
            </motion.div>
          )}

          {screen === "details" && (
            <motion.div key="details" style={{ position: "absolute", inset: 0 }}
              initial={dir === 1 ? slide.enterLeft : slide.enterRight}
              animate={slide.center}
              exit={dir === -1 ? slide.exitRight : slide.exitLeft}
              transition={tx}>
              <JestaOpportunityDetails opp={selected} onBack={goBack} onJoin={goToPending} onOpenProfile={openProfile} />
            </motion.div>
          )}

          {screen === "pending" && (
            <motion.div key="pending" style={{ position: "absolute", inset: 0 }}
              initial={slide.enterLeft} animate={slide.center} exit={slide.exitRight} transition={tx}>
              <JestaPending opp={selected} onBack={goBack} />
            </motion.div>
          )}

          {screen === "schedule" && (
            <motion.div key="schedule" style={{ position: "absolute", inset: 0 }}
              initial={slideUp.enter} animate={slideUp.center} exit={slideUp.exit} transition={txUp}>
              <JestaSchedule
                onBack={goBack}
                isApproved={demoSignupApproved}
                onLocalApprove={() => approveVolunteer("v-1")}
                onOpenChat={(contract) => openChat(contract, ROLES.VOLUNTEER)}
              />
            </motion.div>
          )}

          {screen === "org-dashboard" && (
            <motion.div key="org-dashboard" style={{ position: "absolute", inset: 0 }}
              initial={slideUp.enter} animate={slideUp.center} exit={slideUp.exit} transition={txUp}>
              <JestaOrgDashboard
                onBack={goBack}
                onOpenCreate={handleOpenCreate}
                onApproveVolunteer={approveVolunteer}
                approvedVolunteerIds={approvedVolunteerIds}
                onOpenProfile={openProfile}
                onOpenChat={(contract) => openChat(contract, ROLES.ORG)}
              />
            </motion.div>
          )}

        </AnimatePresence>

        {/* ── Floating Chat FAB ── */}
        <AnimatePresence>
          {showFab && (
            <motion.div
              key="chat-fab"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 28 }}
              style={{ position: "absolute", bottom: 28, left: 18, zIndex: 6000 }}
            >
              {/* Pulse ring */}
              {TOTAL_UNREAD > 0 && (
                <motion.div
                  animate={{ scale: [1, 1.55, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  style={{
                    position: "absolute", inset: 0, borderRadius: "50%",
                    background: "linear-gradient(135deg,#9333ea,#ec4899)",
                    pointerEvents: "none",
                  }}
                />
              )}

              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setInboxOpen(true)}
                style={{
                  width: 52, height: 52, borderRadius: "50%", border: "none",
                  background: "linear-gradient(135deg,#9333ea,#ec4899)",
                  boxShadow: "0 6px 20px rgba(147,51,234,0.45)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  cursor: "pointer", position: "relative",
                }}
              >
                <MessageCircle size={22} color="#fff" strokeWidth={2} />

                {/* Unread badge */}
                {TOTAL_UNREAD > 0 && (
                  <div style={{
                    position: "absolute", top: -3, right: -3,
                    minWidth: 18, height: 18, borderRadius: 9,
                    background: "#fff",
                    border: "2px solid #9333ea",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 9, fontWeight: 900, color: "#9333ea",
                    fontFamily: "'Heebo',system-ui,sans-serif",
                  }}>
                    {TOTAL_UNREAD}
                  </div>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        <JestaSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          onGoToSchedule={goToSchedule}
          onOpenCreateModal={handleOpenCreate}
          onGoToOrgDashboard={goToOrgDashboard}
          onOpenProfile={openProfile}
        />

        <JestaCreateModal
          isOpen={createModalOpen}
          onClose={() => setCreateModalOpen(false)}
          onPublish={handlePublish}
        />

        <JestaPublicProfile
          isOpen={profileModal.isOpen}
          onClose={closeProfile}
          type={profileModal.type}
          userData={profileModal.data}
        />

        {/* Chat inbox sheet — z-7600 */}
        <JestaChatInbox
          isOpen={inboxOpen}
          onClose={() => setInboxOpen(false)}
          onOpenChat={openChatFromInbox}
          viewerRole={ROLES.VOLUNTEER}
        />

        {/* Individual chat — z-8000 */}
        <JestaChat
          isOpen={chatModal.isOpen}
          onClose={closeChat}
          contract={chatModal.contract}
          viewerRole={chatModal.viewerRole}
        />

      </div>
    </div>
  );
}
