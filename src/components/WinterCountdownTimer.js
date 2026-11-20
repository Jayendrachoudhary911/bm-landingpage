import React, { useState, useEffect } from "react";
import {
  Box,
  Container,
  Typography,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { motion } from "framer-motion";
import PopNotifyButton from "./PopNotifyButton";
import NotifyModal from "./NotifyModal";
import { saveToHypeList } from "./HypeListService";

// Target: 10th December 2026 08:30 PM IST
const TARGET_TIMESTAMP = new Date("2026-12-10T20:30:00+05:30").getTime();

function calculateTimeLeft() {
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

export default function WinterCountdownTimer({ user }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);
  const [modalOpen, setModalOpen] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const key = `bm_hype_subscribed_${user?.uid || user?.email || "guest"}`;
    if (localStorage.getItem(key) === "true") {
      setIsSubscribed(true);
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
        console.error("Auto-save failed:", err);
        setModalOpen(true);
      } finally {
        setSaving(false);
      }
    } else {
      setModalOpen(true);
    }
  };

  const units = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HOURS", value: timeLeft.hours },
    { label: "MINUTES", value: timeLeft.minutes },
    { label: "SECONDS", value: timeLeft.seconds },
  ];

  return (
    <Box
      id="winter-special-timer"
      component="section"
      aria-label="Winter Special 2026 Countdown"
      sx={{
        position: "relative",
        py: { xs: 8, md: 8 },
        backgroundColor: "#030712",
        overflow: "hidden",
      }}
    >
      {/* Winter Landscape Background Image */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: "url('/assets/winter_bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.38,
          zIndex: 0,
          filter: "contrast(1.15) brightness(0.85)",
          transform: "scale(1.02)",
        }}
      />

      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: `
            linear-gradient(180deg, #000000 0%, rgba(3, 7, 18, 0.5) 30%, rgba(3, 7, 18, 0.2) 70%, #000000 100%),
            radial-gradient(circle at 50% 40%, transparent 20%, #0307124d 90%),
            radial-gradient(circle at 50% 0%, rgba(14, 165, 233, 0.2) 0%, transparent 60%)
          `,
          zIndex: 1,
          pointerEvents: "none",
        }}
      />

      {/* Decorative ambient glowing blurs */}
      <Box
        sx={{
          position: "absolute",
          top: "20%",
          left: "5%",
          width: 320,
          height: 320,
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.15), transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />
      <Box
        sx={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: 360,
          height: 360,
          background: "radial-gradient(circle, rgba(147, 51, 234, 0.15), transparent 70%)",
          filter: "blur(70px)",
          pointerEvents: "none",
          zIndex: 1,
        }}
      />

      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
        <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>

          <Typography
            variant={isMobile ? "h4" : "h3"}
            component="h2"
            fontWeight={800}
            sx={{
              color: "#fff",
              mb: 1.5,
              letterSpacing: "-0.5px",
              background: "linear-gradient(180deg, #ffffff 30%, #94a3b8 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            The Winter Special Drops In
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "rgba(255, 255, 255, 0.7)",
              maxWidth: 620,
              mx: "auto",
              fontSize: { xs: "0.95rem", md: "1.1rem" },
              lineHeight: 1.6,
            }}
          >
            Exclusive new features, group adventure bonuses, and holiday surprises are arriving. Join the hype list to get early notification!
          </Typography>
        </Box>

        {/* Countdown Grid */}
        <Grid container spacing={{ xs: 1.5, sm: 2.5, md: 3 }} justifyContent="center" sx={{ maxWidth: 900, mx: "auto", mb: 6 }}>
          {units.map((unit) => (
            <Grid item xs={6} sm={3} key={unit.label}>
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <Box
                  sx={{
                    background: "linear-gradient(180deg, rgba(0, 0, 0, 0.14) 0%, rgba(0, 0, 0, 0.38) 100%)",
                    backdropFilter: "blur(16px)",
                    borderRadius: 6.5,
                    py: { xs: 1.5, sm: 2.5, md: 2.5 },
                    px: 2,
                    textAlign: "center",
                    boxShadow: "inset 0 1px 2px rgba(255, 255, 255, 0.2)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <Typography
                    variant={isMobile ? "h4" : "h2"}
                    fontWeight={900}
                    sx={{
                      fontVariantNumeric: "tabular-nums",
                      color: "#f8fafc",
                      lineHeight: 1,
                      mb: 1,
                    }}
                  >
                    {String(unit.value).padStart(2, "0")}
                  </Typography>

                  <Typography
                    variant="caption"
                    fontWeight={700}
                    sx={{
                      color: "#b6e9ff",
                      letterSpacing: "2px",
                      fontSize: { xs: "0.5rem", sm: "0.8rem" },
                    }}
                  >
                    {unit.label}
                  </Typography>
                </Box>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* CTA Bar below timer */}
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            textAlign: "center",
          }}
        >

          <PopNotifyButton
            isSubscribed={isSubscribed}
            loading={saving}
            onClick={handleNotifyClick}
            size="medium"
            defaultText="Notify Me for Winter Drop"
            confirmedText="✓ On Hype List"
            sx={{ px: 3.5, py: 1.1, fontSize: "0.95rem" }}
          />
        </Box>
      </Container>

      <NotifyModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        user={user}
        onSubscribed={() => setIsSubscribed(true)}
      />
    </Box>
  );
}
