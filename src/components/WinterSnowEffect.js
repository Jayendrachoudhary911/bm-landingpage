import React, { useEffect, useRef, useState } from "react";
import { Box, Tooltip, IconButton, Fade } from "@mui/material";
import AcUnitIcon from "@mui/icons-material/AcUnit";

export default function WinterSnowEffect() {
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(() => {
    return localStorage.getItem("bm_winter_snow_enabled") !== "false";
  });
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);

    const handleMotionChange = (e) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMotionChange);
    return () => mediaQuery.removeEventListener("change", handleMotionChange);
  }, []);

  const toggleSnow = () => {
    setEnabled((prev) => {
      const next = !prev;
      localStorage.setItem("bm_winter_snow_enabled", String(next));
      return next;
    });
  };

  useEffect(() => {
    if (!enabled || isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    // Create realistic layered snowflakes (background, midground, foreground)
    const flakeCount = Math.min(Math.floor(width / 16), 75);
    const flakes = [];

    for (let i = 0; i < flakeCount; i++) {
      flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 2.2 + 0.8, // 0.8px to 3.0px
        density: Math.random() * flakeCount,
        speedY: Math.random() * 0.9 + 0.4, // Fall speed
        swaySpeed: Math.random() * 0.02 + 0.005,
        swayRange: Math.random() * 1.5 + 0.5,
        swayAngle: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.6 + 0.25,
      });
    }

    let isTabVisible = !document.hidden;
    const handleVisibility = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", handleVisibility);

    const render = () => {
      if (!isTabVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];

        // Draw snowflake with soft frost glow
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2, false);
        ctx.fillStyle = `rgba(224, 242, 254, ${f.opacity})`;
        ctx.shadowColor = "rgba(56, 189, 248, 0.4)";
        ctx.shadowBlur = f.radius > 2 ? 4 : 1;
        ctx.fill();

        // Update positions with natural winter breeze sway
        f.swayAngle += f.swaySpeed;
        f.y += f.speedY;
        f.x += Math.sin(f.swayAngle) * f.swayRange;

        // Reset if off-screen
        if (f.y > height + 5) {
          f.y = -5;
          f.x = Math.random() * width;
        }
        if (f.x > width + 5) {
          f.x = -5;
        } else if (f.x < -5) {
          f.x = width + 5;
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [enabled, isReducedMotion]);

  return (
    <>
      {/* Top subtle frosty atmospheric glow */}
      <Box
        sx={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 180,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(56, 189, 248, 0.08) 0%, transparent 75%)",
          pointerEvents: "none",
          zIndex: 998,
        }}
      />

      {/* Fullscreen falling snow canvas */}
      {enabled && !isReducedMotion && (
        <canvas
          ref={canvasRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            zIndex: 999,
          }}
        />
      )}

      {/* Floating Winter Theme Toggle (Bottom-Right Corner) */}
      <Box
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          zIndex: 1200,
        }}
      >
        <Tooltip
          title={enabled ? "Disable Winter Snowfall" : "Enable Winter Snowfall"}
          placement="left"
          TransitionComponent={Fade}
        >
          <IconButton
            onClick={toggleSnow}
            aria-label="Toggle Winter Snowfall"
            sx={{
              width: 40,
              height: 40,
              backgroundColor: enabled
                ? "rgba(15, 23, 42, 0.85)"
                : "rgba(15, 23, 42, 0.5)",
              backdropFilter: "blur(12px)",
              border: enabled
                ? "1px solid rgba(56, 189, 248, 0.5)"
                : "1px solid rgba(255, 255, 255, 0.15)",
              color: enabled ? "#38bdf8" : "rgba(255, 255, 255, 0.4)",
              boxShadow: 'none',
              transition: "all 0.3s ease",
              "&:hover": {
                backgroundColor: "rgba(15, 23, 42, 0.95)",
                borderColor: "#38bdf8",
                color: "#38bdf8",
                transform: "scale(1.08)",
                boxShadow: "none",
              },
            }}
          >
            <AcUnitIcon sx={{ fontSize: 20 }} />
          </IconButton>
        </Tooltip>
      </Box>
    </>
  );
}
