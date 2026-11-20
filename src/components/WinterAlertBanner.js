import React, { useState, useEffect } from "react";
import { Box, Typography, IconButton } from "@mui/material";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import CloseIcon from "@mui/icons-material/Close";
import PopNotifyButton from "./PopNotifyButton";
import NotifyModal from "./NotifyModal";
import { saveToHypeList } from "./HypeListService";

export default function WinterAlertBanner({ user }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [saving, setSaving] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const key = `bm_hype_subscribed_${user?.uid || user?.email || "guest"}`;
    if (localStorage.getItem(key) === "true") {
      setIsSubscribed(true);
    }
    if (sessionStorage.getItem("bm_winter_banner_dismissed") === "true") {
      setDismissed(true);
    }
  }, [user]);

  const handleNotifyClick = async () => {
    if (isSubscribed) return;

    if (user && user.email) {
      setSaving(true);
      try {
        await saveToHypeList({
          name: user.displayName || user.email.split("@")[0],
          email: user.email,
          uid: user.uid,
        });
        const key = `bm_hype_subscribed_${user.uid || user.email}`;
        localStorage.setItem(key, "true");
        setIsSubscribed(true);
      } catch (err) {
        console.error("Auto-save to hype_list failed:", err);
        setModalOpen(true);
      } finally {
        setSaving(false);
      }
    } else {
      setModalOpen(true);
    }
  };

  const handleDismiss = (e) => {
    e.stopPropagation();
    setDismissed(true);
    sessionStorage.setItem("bm_winter_banner_dismissed", "true");
  };

  if (dismissed) return null;

  return (
    <>
      <Box
        component="aside"
        aria-label="Winter Special Alert"
        sx={{
          width: "100%",
          maxWidth: "1200px",
          mx: "auto",
          mt: { xs: 1, sm: 0.5 },
          display: "flex",
          justifyContent: "center",
          pointerEvents: "auto",
        }}
      >
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "space-between",
            gap: { xs: 1.2, sm: 2 },
            p: { xs: 1.2, sm: "5px 8px" },
            borderRadius: "20px",
            background:
              "linear-gradient(90deg, rgba(14, 165, 233, 0.22) 0%, rgba(30, 58, 138, 0.4) 50%, rgba(56, 189, 248, 0.2) 100%)",
            backdropFilter: "blur(16px)",
            border: "0px solid rgba(56, 189, 248, 0.4)",
            boxShadow:
              "none",
            transition: "all 0.3s ease",
            "&:hover": {
              borderColor: "rgba(56, 189, 248, 0.7)",
              boxShadow:
                "none",
            },
          }}
        >
<Box
  sx={{
    display: "flex",
    alignItems: "center",
    justifyContent: { xs: "center", sm: "flex-start" },
    textAlign: { xs: "center", sm: "left" },
    width: "100%",
  }}
>
  <Typography
    variant="body2"
    sx={{
      color: "#f8fafc",
      fontSize: { xs: "0.8rem", sm: "0.88rem" },
      fontWeight: 500,
      lineHeight: 1.45,
      display: "block",
    }}
  >
    <AcUnitIcon
      sx={{
        "&&": {
          color: "#38bdf8",
          fontSize: 16,
          verticalAlign: "text-bottom",
          mr: 0.7,
        },
      }}
    />
    Winter Special drop is coming on{" "}
    <Box component="span" sx={{ fontWeight: 700, color: "#7dd3fc" }}>
      10th Dec 2026 at 08:30 PM IST
    </Box>
    ! Stay tuned ❄️
  </Typography>
</Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <PopNotifyButton
              isSubscribed={isSubscribed}
              loading={saving}
              onClick={handleNotifyClick}
              defaultText="Notify Me"
              confirmedText="✓ On Hype List"
            />

            <IconButton
              size="small"
              onClick={handleDismiss}
              aria-label="Dismiss banner"
              sx={{
                color: "rgba(255, 255, 255, 0.6)",
                p: 0.5,
                "&:hover": { color: "#fff", backgroundColor: "rgba(255, 255, 255, 0.1)" },
              }}
            >
              <CloseIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </Box>
        </Box>
      </Box>

      <NotifyModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        user={user}
        onSubscribed={() => setIsSubscribed(true)}
      />
    </>
  );
}
