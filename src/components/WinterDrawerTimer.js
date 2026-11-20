import React, { useState, useEffect } from "react";
import { Box, Typography, Chip, keyframes } from "@mui/material";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import EventAvailableRoundedIcon from "@mui/icons-material/EventAvailableRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ScheduleRoundedIcon from "@mui/icons-material/ScheduleRounded";
import PopNotifyButton from "./PopNotifyButton";
import NotifyModal from "./NotifyModal";
import { saveToHypeList } from "./HypeListService";

const TARGET_TIMESTAMP = new Date("2026-12-10T20:30:00+05:30").getTime();

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.7); }
  70% { box-shadow: 0 0 0 5px rgba(56, 189, 248, 0); }
  100% { box-shadow: 0 0 0 0 rgba(56, 189, 248, 0); }
`;

export function calculateWinterTimeLeft() {
  const difference = TARGET_TIMESTAMP - new Date().getTime();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / 1000 / 60) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    isPast: false,
  };
}

/**
 * Mini countdown badge for notification items in the drawer list
 */
export function WinterNotificationBadge() {
  const [timeLeft, setTimeLeft] = useState(calculateWinterTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateWinterTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formattedTime = `${timeLeft.days}d ${String(timeLeft.hours).padStart(2, "0")}h ${String(timeLeft.minutes).padStart(2, "0")}m ${String(timeLeft.seconds).padStart(2, "0")}s`;

  return (
    <Box
      sx={{
        mt: 1.25,
        display: "inline-flex",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 1.25,
        px: 1.5,
        py: 0.75,
        borderRadius: "12px",
        background: "linear-gradient(135deg, rgba(56, 189, 248, 0.14) 0%, rgba(14, 165, 233, 0.04) 100%)",
      }}
    >
      {/* Live Pulsing Dot & Timer */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.85 }}>
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            backgroundColor: "#38bdf8",
            animation: timeLeft.isPast ? "none" : `${pulse} 2s infinite`,
          }}
        />
        <AccessTimeRoundedIcon sx={{ fontSize: 15, color: "#38bdf8" }} />
        <Typography
          component="span"
          sx={{
            color: "#7dd3fc",
            fontWeight: 700,
            fontSize: "0.78rem",
            fontFamily: "'JetBrains Mono', 'Roboto Mono', monospace",
            fontVariantNumeric: "tabular-nums",
            letterSpacing: "0.4px",
          }}
        >
          {formattedTime}
        </Typography>
      </Box>

      {/* Subtle Vertical Divider */}
      <Box
        sx={{
          width: "1px",
          height: "14px",
          backgroundColor: "rgba(255, 255, 255, 0.14)",
          display: { xs: "none", sm: "block" },
        }}
      />

      {/* Drop Date */}
      <Typography
        variant="caption"
        sx={{
          color: "rgba(255, 255, 255, 0.65)",
          fontSize: "0.74rem",
          fontWeight: 500,
          letterSpacing: "0.2px",
        }}
      >
        Drops{" "}
        <Box component="span" sx={{ color: "rgba(255, 255, 255, 0.9)", fontWeight: 600 }}>
          10 Dec 2026, 08:30 PM IST
        </Box>
      </Typography>
    </Box>
  );
}

/**
 * Styled Header & Suspenseful Details for the Notification Details Drawer
 */
export function WinterNotificationHeader({ timestamp = "11/20/2026, 5:30:00 PM" }) {
  return (
    <Box sx={{ mb: 2 }}>
      {/* Top Meta Row: Category Tag + Timestamp */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 1,
          mb: 1.5,
        }}
      >
        <Chip
          size="small"
          icon={<AutoAwesomeRoundedIcon sx={{ "&&": { fontSize: 13, color: "#38bdf8" } }} />}
          label="SPECIAL DROP"
          sx={{
            height: 22,
            backgroundColor: "rgba(56, 189, 248, 0.14)",
            color: "#7dd3fc",
            fontWeight: 700,
            fontSize: "0.65rem",
            letterSpacing: "0.9px",
            borderRadius: "6px",
          }}
        />

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, color: "rgba(148, 163, 184, 0.75)" }}>
          <ScheduleRoundedIcon sx={{ fontSize: 13 }} />
          <Typography variant="caption" sx={{ fontSize: "0.72rem", fontWeight: 500 }}>
            {timestamp}
          </Typography>
        </Box>
      </Box>

      {/* Title with Styled Icon Badge */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1.25, mb: 1.25 }}>
        <Box
          sx={{
            width: 34,
            height: 34,
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, rgba(56, 189, 248, 0.22) 0%, rgba(14, 165, 233, 0.08) 100%)",
            flexShrink: 0,
          }}
        >
          <AcUnitRoundedIcon sx={{ color: "#38bdf8", fontSize: 19 }} />
        </Box>

        <Typography
          variant="h6"
          sx={{
            color: "#f8fafc",
            fontWeight: 800,
            fontSize: { xs: "1.15rem", sm: "1.3rem" },
            lineHeight: 1.25,
            letterSpacing: "-0.3px",
          }}
        >
          Upcoming Winter Special Drop!
        </Typography>
      </Box>

      {/* Suspenseful Narrative Copy */}
      <Typography
        variant="body2"
        sx={{
          color: "rgba(203, 213, 225, 0.88)",
          fontSize: "0.875rem",
          lineHeight: 1.65,
          mb: 2,
        }}
      >
        We’ve been working on something big in the dark—and it’s almost ready to step into the cold. Our{" "}
        <Box component="span" sx={{ color: "#f8fafc", fontWeight: 600 }}>
          Winter Special Drop
        </Box>{" "}
        officially unlocks on{" "}
        <Box
          component="span"
          sx={{
            color: "#7dd3fc",
            fontWeight: 600,
            backgroundColor: "rgba(56, 189, 248, 0.12)",
            px: 0.75,
            py: 0.2,
            borderRadius: "5px",
          }}
        >
          10 Dec 2026 at 08:30 PM IST
        </Box>
        . No spoilers just yet—only hints of what’s waiting beneath the frost.
      </Typography>

    </Box>
  );
}

/**
 * Full interactive countdown view with PopNotifyButton inside the details drawer
 */
export function WinterDrawerDetailsView({ user }) {
  const [timeLeft, setTimeLeft] = useState(calculateWinterTimeLeft);
  const [modalOpen, setModalOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateWinterTimeLeft());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const key = `bm_hype_subscribed_${user?.uid || user?.email || "guest"}`;
    if (localStorage.getItem(key) === "true") {
      setIsSubscribed(true);
    }
  }, [user]);

  const handleNotify = async () => {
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
        console.error("Auto save failed:", err);
        setModalOpen(true);
      } finally {
        setSaving(false);
      }
    } else {
      setModalOpen(true);
    }
  };

  const timerUnits = [
    { label: "DAYS", val: timeLeft.days },
    { label: "HRS", val: timeLeft.hours },
    { label: "MIN", val: timeLeft.minutes },
    { label: "SEC", val: timeLeft.seconds },
  ];

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        mt: 2,
        mb: 6,
        borderRadius: "16px",
        backgroundImage: "url('/assets/winter_bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Subtle Dark Gradient Overlay (No Blur) for Text Legibility */}
      <Box
        sx={{
          position: "relative",
          background:
            "linear-gradient(180deg, rgba(6, 14, 28, 0.55) 0%, rgba(7, 17, 34, 0.72) 65%, rgba(4, 10, 22, 0.88) 100%)",
        }}
      >
        {/* Main Content Area */}
        <Box sx={{ p: 2.5 }}>
          {/* Header Row */}
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: 1.5,
              mb: 2.5,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: "11px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "rgba(56, 189, 248, 0.16)",
                }}
              >
                <AcUnitRoundedIcon sx={{ color: "#38bdf8", fontSize: 21 }} />
              </Box>

              <Box>
                <Typography
                  variant="subtitle1"
                  sx={{
                    color: "#f8fafc",
                    fontWeight: 700,
                    lineHeight: 1.2,
                    fontSize: "1rem",
                    textShadow: "0 2px 8px rgba(0, 0, 0, 0.5)",
                  }}
                >
                  Winter Special Release
                </Typography>
                <Box sx={{ display: "flex", alignItems: "center", gap: 0.6, mt: 0.35 }}>
                  <EventAvailableRoundedIcon sx={{ fontSize: 13, color: "#7dd3fc" }} />
                  <Typography
                    variant="caption"
                    sx={{
                      color: "rgba(226, 232, 240, 0.85)",
                      fontSize: "0.74rem",
                      fontWeight: 500,
                    }}
                  >
                    10 Dec 2026 • 08:30 PM IST
                  </Typography>
                </Box>
              </Box>
            </Box>

            {/* Status Pill */}
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.75,
                px: 1.15,
                py: 0.45,
                borderRadius: "20px",
                backgroundColor: "rgba(15, 23, 42, 0.65)",
              }}
            >
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  backgroundColor: timeLeft.isPast ? "#4ade80" : "#38bdf8",
                  animation: timeLeft.isPast ? "none" : `${pulse} 2s infinite`,
                }}
              />
              <Typography
                sx={{
                  color: timeLeft.isPast ? "#86efac" : "#7dd3fc",
                  fontSize: "0.66rem",
                  fontWeight: 700,
                  letterSpacing: "0.6px",
                  textTransform: "uppercase",
                }}
              >
                {timeLeft.isPast ? "Live Now" : "Countdown"}
              </Typography>
            </Box>
          </Box>

          {/* Proper 4-Column Full-Width Timer Grid */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: { xs: 1, sm: 1.5 },
              width: "100%",
            }}
          >
            {timerUnits.map((u, idx) => {
              const isSeconds = idx === 3;
              return (
                <Box
                  key={u.label}
                  sx={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    py: { xs: 1.6, sm: 2 },
                    px: 1,
                    borderRadius: "14px",
                    background: isSeconds
                      ? "linear-gradient(180deg, rgba(56, 189, 248, 0.22) 0%, rgba(15, 23, 42, 0.78) 100%)"
                      : "rgba(9, 16, 31, 0.68)",
                  }}
                >
                  {/* Flip-Clock Center Split Line */}
                  <Box
                    sx={{
                      position: "absolute",
                      top: "44%",
                      left: 0,
                      right: 0,
                      height: "1px",
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      pointerEvents: "none",
                    }}
                  />

                  <Typography
                    sx={{
                      color: isSeconds ? "#7dd3fc" : "#ffffff",
                      fontWeight: 800,
                      fontFamily: "'JetBrains Mono', 'Roboto Mono', monospace",
                      fontVariantNumeric: "tabular-nums",
                      lineHeight: 1,
                      fontSize: { xs: "1.45rem", sm: "1.85rem" },
                      letterSpacing: "-0.5px",
                      textShadow: isSeconds
                        ? "0 0 16px rgba(56, 189, 248, 0.5)"
                        : "0 2px 10px rgba(0, 0, 0, 0.45)",
                    }}
                  >
                    {String(u.val).padStart(2, "0")}
                  </Typography>

                  <Typography
                    variant="caption"
                    sx={{
                      mt: 0.75,
                      color: isSeconds ? "#38bdf8" : "rgba(203, 213, 225, 0.8)",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      lineHeight: 1,
                    }}
                  >
                    {u.label}
                  </Typography>
                </Box>
              );
            })}
          </Box>
        </Box>

        {/* Bottom Action Strip */}
        <Box
          sx={{
            px: 2.5,
            py: 1.75,
            backgroundColor: "rgba(4, 9, 20, 0.65)",
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: { xs: "stretch", sm: "center" },
            justifyContent: "space-between",
            gap: 1.5,
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "rgba(226, 232, 240, 0.85)",
              fontSize: "0.76rem",
              lineHeight: 1.4,
            }}
          >
            {isSubscribed
              ? "You're on the list! We'll alert you the second the reveal drops."
              : "Join the Hype List now and be first in line when the reveal unlocks."}
          </Typography>

          <Box sx={{ flexShrink: 0, display: "flex", justifyContent: { xs: "flex-end", sm: "flex-start" } }}>
            <PopNotifyButton
              isSubscribed={isSubscribed}
              loading={saving}
              onClick={handleNotify}
              defaultText="Notify Me"
              confirmedText="✓ On Hype List"
            />
          </Box>
        </Box>
      </Box>

      <NotifyModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        user={user}
        onSubscribed={() => setIsSubscribed(true)}
      />
    </Box>
  );
}