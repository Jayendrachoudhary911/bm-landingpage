import React, { useState } from "react";
import { Button, Box } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

// Animated bursting particle dots
const PARTICLE_COUNT = 8;
const particles = Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
  const angle = (i * 360) / PARTICLE_COUNT;
  const radius = 28;
  const x = Math.cos((angle * Math.PI) / 180) * radius;
  const y = Math.sin((angle * Math.PI) / 180) * radius;
  return { id: i, x, y };
});

export default function PopNotifyButton({
  isSubscribed,
  loading,
  onClick,
  size = "small",
  defaultText = "Notify Me",
  confirmedText = "✓ On Hype List",
  sx = {},
}) {
  const [showBurst, setShowBurst] = useState(false);

  const handleClick = (e) => {
    if (isSubscribed || loading) return;
    setShowBurst(true);
    setTimeout(() => setShowBurst(false), 1200);
    if (onClick) onClick(e);
  };

  return (
    <Box sx={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      {/* Confetti / Particle Burst on confirmation */}
      <AnimatePresence>
        {(showBurst || isSubscribed) && (
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              width: 0,
              height: 0,
              pointerEvents: "none",
              zIndex: 10,
            }}
          >
            {particles.map((p) => (
              <motion.span
                key={p.id}
                initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1.4, 0],
                  opacity: [1, 1, 0],
                  x: p.x,
                  y: p.y,
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
                style={{
                  position: "absolute",
                  width: 5,
                  height: 5,
                  borderRadius: "50%",
                  backgroundColor: p.id % 2 === 0 ? "#38bdf8" : "#4ade80",
                  boxShadow: "0 0 8px #38bdf8",
                  top: -2.5,
                  left: -2.5,
                }}
              />
            ))}
          </Box>
        )}
      </AnimatePresence>

      <motion.div
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.92 }}
        animate={
          isSubscribed
            ? {
                scale: [1, 1.22, 0.96, 1],
                transition: { duration: 0.5, type: "spring", stiffness: 450, damping: 15 },
              }
            : {}
        }
      >
        <Button
          variant="contained"
          size={size}
          onClick={handleClick}
          disabled={loading}
          startIcon={
            isSubscribed ? (
              <motion.span
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 14 }}
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <CheckCircleIcon sx={{ fontSize: "1.1rem !important", color: "#4ade80" }} />
              </motion.span>
            ) : (
              <motion.span
                animate={
                  loading
                    ? { rotate: 360 }
                    : { rotate: [0, -12, 12, -8, 8, 0] }
                }
                transition={
                  loading
                    ? { repeat: Infinity, duration: 1, ease: "linear" }
                    : { repeat: Infinity, repeatDelay: 3.5, duration: 0.8 }
                }
                style={{ display: "inline-flex", alignItems: "center" }}
              >
                <NotificationsActiveIcon sx={{ fontSize: "1.1rem !important" }} />
              </motion.span>
            )
          }
          sx={{
            flexShrink: 0,
            px: 1.2,
            py: 0.1,
            width: size === "small" ? 120 : 280,
            borderRadius: "999px",
            fontWeight: 700,
            fontSize: "0.85rem",
            textTransform: "none",
            background: isSubscribed
              ? "rgba(34, 197, 94, 0.16)"
              : "linear-gradient(90deg, #beebff 0%, #a7e2ff 100%)",
            color: isSubscribed ? "#4ade80" : "#00114e",
            border: isSubscribed ? "1px solid rgba(34, 197, 94, 0.45)" : "none",
            boxShadow: 'none',
            transition: "all 0.25s ease",
            "&:hover": {
              background: isSubscribed
                ? "rgba(34, 197, 94, 0.26)"
                : "linear-gradient(90deg, #0284c7 0%, #0369a1 100%)",
              color: isSubscribed ? "#4ade80" : "#fff",
              boxShadow: 'none',
            },
            ...sx,
          }}
        >
          {isSubscribed ? confirmedText : loading ? "Saving..." : defaultText}
        </Button>
      </motion.div>
    </Box>
  );
}
