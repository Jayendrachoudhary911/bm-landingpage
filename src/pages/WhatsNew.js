import React from "react";
import {
  Box,
  Container,
  Typography,
  Stack,
  alpha,
  Divider,
  Button,
  Chip,
} from "@mui/material";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import NewReleasesRoundedIcon from "@mui/icons-material/NewReleasesRounded";
import MapRoundedIcon from "@mui/icons-material/MapRounded";
import ForumRoundedIcon from "@mui/icons-material/ForumRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { useCustomTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const M3_EXPRESSIVE_PALETTE = {
  emerald: {
    accent: "#8cefcb",
    ambientGradient: "radial-gradient(ellipse at 80% 30%, rgba(0, 85, 42, 0.55) 0%, #09090b 75%)",
    light: { bg: "#A6F5BA", text: "#00210E", container: "#DBFCE3", onContainer: "#006D37" },
    dark: { bg: "#b6ffd7", text: "#21542e", container: "#e4fff0", onContainer: "#17c14d" },
  },
  blue: {
    accent: "#88b7f0",
    light: { bg: "#D7E3FF", text: "#001B3F", container: "#EEF2FF", onContainer: "#004785" },
    dark: { bg: "#d3e7ff", text: "#203362", container: "#e2f0ff", onContainer: "#457ed8" },
  },
  purple: {
    accent: "#c8b6ff",
    light: { bg: "#EBDCFF", text: "#25005A", container: "#F6EEFF", onContainer: "#6940A5" },
    dark: { bg: "#e2d1ff", text: "#44236f", container: "#ecdeff", onContainer: "#a473ff" },
  },
  orange: {
    accent: "#ffd6b4",
    light: { bg: "#FFDBCA", text: "#341000", container: "#FFECE2", onContainer: "#984013" },
    dark: { bg: "#ffdac5", text: "#703e26", container: "#ffeae2", onContainer: "#fb712c" },
  },
};

const releaseHighlights = [
  {
    icon: MapRoundedIcon,
    title: "Trips & AI Planning",
    desc: "Private and public trips, join requests, Host controls, collaborative itineraries, and AI-assisted travel planning.",
    palette: M3_EXPRESSIVE_PALETTE.emerald,
  },
  {
    icon: ForumRoundedIcon,
    title: "Chat & Expense Splits",
    desc: "Group chats, direct messages, voice communication, shared media, and automated group bill splitting.",
    palette: M3_EXPRESSIVE_PALETTE.blue,
  },
  {
    icon: ShieldRoundedIcon,
    title: "Maps, Safety & Live Controls",
    desc: "Destination, weather, and air-quality insights paired with profile visibility, reporting/blocking, and live location controls.",
    palette: M3_EXPRESSIVE_PALETTE.purple,
  },
  {
    icon: GavelRoundedIcon,
    title: "Live Launch & Legal Trust",
    desc: "Live on web and Google Play Store with our 64-section Terms of Service, Privacy Policy, and Community Guidelines.",
    palette: M3_EXPRESSIVE_PALETTE.orange,
  },
];

const RELEASE_TIMELINE = [
  {
    id: "rel-2025-10",
    date: "October 23, 2025",
    version: "v1.0",
    title: "Trip Creation, Management & AI Itinerary Foundation",
    summary: "Launched core collaborative trip workspaces and intelligent itinerary planning across BunkMates.",
    points: [
      "Trip Creation & Management: Create and manage private and public trips with participant join requests, Host approval workflows, invitations, and Host administrative controls.",
      "Itinerary Planning & AI-Assisted Travel Planning: Build structured multi-day itineraries together with AI-assisted itinerary generation, destination assistance, summarization, and personalized trip suggestions.",
    ],
  },
  {
    id: "rel-2025-12",
    date: "December 1, 2025",
    version: "v1.4",
    title: "Group Communication & Expense Splitting",
    summary: "Unified real-time squad messaging and shared group expense tracking inside every trip.",
    points: [
      "Expense Recording & Group Bill Splitting: Record shared trip expenses, split group bills cleanly across participants, and simplify balances automatically.",
      "Group Communication: Full squad communication featuring group chats, username-based direct messages with recipient request acceptance, voice communication, and photo and video media sharing.",
    ],
  },
  {
    id: "rel-2026-03",
    date: "March 14, 2026",
    version: "v1.8",
    title: "Maps, Destination Info, Weather & Air-Quality Insights",
    summary: "Added location-aware travel context and environmental visibility for trip destinations.",
    points: [
      "Maps & Destination Info: Interactive map views, curated destination details, and nearby itinerary recommendations tailored to your planned stops.",
      "Weather & Air-Quality Insights: Live weather conditions and air-quality information integrated directly into trip planning workflows.",
    ],
  },
  {
    id: "rel-2026-08",
    date: "August 23, 2026",
    version: "v2.1 · Beta 3 UI",
    title: "Profiles, In-App Safety & Live Location Sharing Controls",
    summary: "Delivered the refreshed Material 3 Expressive UI, granular profile visibility, and user safety tools.",
    points: [
      "Public & Private User Profiles, Discovery & In-App Safety: Toggle public or private profile visibility, discover fellow travelers, and protect your experience with in-app reporting (messages, users, profiles, trips, media, listings) and user blocking.",
      "Live Location Sharing Controls: Opt-in, user-selected live-location sharing with chosen recipients for the active sharing duration—without requiring continuous precise-location access merely to maintain an account.",
    ],
  },
  {
    id: "rel-2026-11",
    date: "November 20, 2026",
    version: "v2.2",
    title: "Website & Google Play Store Launch",
    summary: "Expanded distribution across the live web platform and official Android app listing.",
    points: [
      "Website & Play Store Launch: Released BunkMates publicly on the web and Google Play Store (com.bunkmates.app), alongside verified direct APK downloads and release metadata on /bm-install.",
    ],
  },
  {
    id: "rel-2026-12",
    date: "December 18, 2026",
    version: "Current Live Release",
    isLatest: true,
    title: "Legal Framework Updates & Streamlined Platform Navigation",
    summary: "Published updated governance documents and finalized streamlined web navigation across BunkMates.",
    points: [
      "Legal Framework Updates: Published the complete 64-section Terms of Service (/terms), updated Privacy Policy (/privacy), and updated Community Guidelines (/community-guidelines), including the Section 64 Intermediary Framework and Grievance Officer desk (Jayendra Choudhary, grievance@bunkmates.xyz).",
      "Navigation & Experience Refinements: Direct access to Features (/features), App Preview & Install (/bm-install), Community Guidelines (/community-guidelines), and this chronological What's New changelog (/explore/whats-new).",
    ],
  },
];

export default function WhatsNewPage() {
  const { isDark } = useCustomTheme();
  const navigate = useNavigate();

  const emeraldTheme = M3_EXPRESSIVE_PALETTE.emerald;

  const colors = {
    background: isDark ? "#000000" : "#f1f3f5",
    surface: isDark ? "#0d0e12" : "#ffffff",
    surfaceInner: isDark ? "rgba(255, 255, 255, 0.03)" : "rgba(0, 0, 0, 0.02)",
    text: isDark ? "#ffffff" : "#09090b",
    secondaryText: isDark ? "#a1a1aa" : "#64748b",
    border: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.08)",
  };

  const handleScrollToRelease = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box
      sx={{
        backgroundColor: colors.background,
        color: colors.text,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      <Box
        component="main"
        sx={{
          flex: 1,
          pt: { xs: 12, sm: 14, md: 16 },
          pb: { xs: 8, md: 12 },
          px: { xs: 1.5, sm: 2.5, md: 3 },
        }}
      >
        <Container maxWidth="lg">
          {/* Header Badge & Title */}
          <Box
            sx={{
              maxWidth: 820,
              mx: "auto",
              textAlign: "center",
              mb: { xs: 5, md: 7 },
            }}
          >
            <Box
              sx={{
                display: "inline-flex",
                alignItems: "center",
                gap: 0.8,
                px: 1.6,
                py: 0.65,
                mb: 2.5,
                borderRadius: "999px",
                backgroundColor: isDark ? alpha(emeraldTheme.accent, 0.12) : emeraldTheme.light.container,
                boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.12), 0 1px 0px rgba(0,0,0,0.01)",
              }}
            >
              <AutoAwesomeRoundedIcon sx={{ fontSize: 14, color: emeraldTheme.accent }} />
              <Typography
                sx={{
                  fontSize: "0.76rem",
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: isDark ? emeraldTheme.accent : emeraldTheme.light.onContainer,
                }}
              >
                RELEASE CHANGELOG · LIVE AS OF DECEMBER 18, 2026
              </Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: "2.2rem", sm: "3rem", md: "3.6rem" },
                lineHeight: 1.1,
                fontWeight: 850,
                letterSpacing: { xs: "-0.035em", md: "-0.05em" },
                color: "#b6ffd7",
                mb: 2,
              }}
            >
              What's New across{" "}
              <Box
                component="span"
                sx={{
                  color: isDark ? "#679c81" : emeraldTheme.light.onContainer,
                }}
              >
                BunkMates.
              </Box>
            </Typography>

            <Typography
              sx={{
                maxWidth: 680,
                mx: "auto",
                fontSize: { xs: "0.95rem", md: "1.05rem" },
                lineHeight: 1.7,
                color: colors.secondaryText,
              }}
            >
              A chronological record of shipped features, platform milestones, and legal framework updates leading to our current live release on December 18, 2026.
            </Typography>
          </Box>

          {/* 4 Core Pillars */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "1fr 1fr 1fr 1fr" },
              gap: 2,
              mb: 4,
            }}
          >
            {releaseHighlights.map((item, idx) => {
              const Icon = item.icon;
              const cardColor = isDark ? item.palette.dark : item.palette.light;

              return (
                <Box
                  key={idx}
                  sx={{
                    p: 2.5,
                    borderRadius: "22px",
                    backgroundColor: cardColor.container,
                    border: `1.2px solid ${alpha(item.palette.accent, isDark ? 0.35 : 0.45)}`,
                    boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.12)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    minHeight: 180,
                  }}
                >
                  <Box
                    sx={{
                      width: 42,
                      height: 42,
                      borderRadius: "12px",
                      display: "grid",
                      placeItems: "center",
                      backgroundColor: isDark ? alpha(item.palette.accent, 0.2) : "#ffffff",
                      color: isDark ? cardColor.text : cardColor.onContainer,
                      border: `1px solid ${alpha(item.palette.accent, isDark ? 0.45 : 0.5)}`,
                      mb: 2,
                    }}
                  >
                    <Icon sx={{ fontSize: 22 }} />
                  </Box>

                  <Box>
                    <Typography
                      sx={{
                        color: isDark ? cardColor.text : cardColor.onContainer,
                        fontWeight: 800,
                        fontSize: "0.95rem",
                        letterSpacing: "-0.02em",
                        mb: 0.6,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      sx={{
                        color: isDark ? alpha(cardColor.text, 0.85) : alpha(cardColor.onContainer, 0.85),
                        fontSize: "0.8rem",
                        lineHeight: 1.55,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </Box>
                </Box>
              );
            })}
          </Box>

          {/* Detailed Release Timeline Card */}
          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              boxSizing: "border-box",
              width: "100%",
              p: { xs: 3, sm: 4.5, md: 5 },
              borderRadius: { xs: "32px", sm: "34px", md: "36px" },
              backgroundColor: "transparent",
              boxShadow: isDark
                ? "inset 0 1px 1px rgba(255, 255, 255, 0.08), 0 16px 40px rgba(0, 0, 0, 0.45)"
                : "inset 0 1px 1px rgba(255, 255, 255, 0.8), 0 12px 32px rgba(0, 0, 0, 0.04)",
            }}
          >
            {/* Ambient Radial Accent */}
            <Box
              sx={{
                position: "absolute",
                top: -80,
                right: -80,
                width: 260,
                height: 260,
                borderRadius: "50%",
                background: emeraldTheme.ambientGradient,
                filter: "blur(40px)",
                pointerEvents: "none",
                zIndex: 0,
              }}
            />

            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1.35fr)" },
                  gap: { xs: 4, md: 6 },
                  mb: 4,
                  alignItems: "start",
                }}
              >
                <Box>
                  <Box
                    sx={{
                      width: 48,
                      height: 48,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "15px",
                      mb: 2,
                      backgroundColor: isDark ? alpha(emeraldTheme.accent, 0.16) : emeraldTheme.light.container,
                      color: isDark ? emeraldTheme.accent : emeraldTheme.light.onContainer,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                    }}
                  >
                    <NewReleasesRoundedIcon sx={{ fontSize: 26 }} />
                  </Box>

                  <Typography
                    variant="h5"
                    sx={{
                      fontWeight: 850,
                      letterSpacing: "-0.03em",
                      color: colors.text,
                      fontSize: { xs: "1.3rem", sm: "1.55rem" },
                      mb: 1.2,
                    }}
                  >
                    Chronological Release Timeline
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: "0.9rem",
                      lineHeight: 1.7,
                      color: colors.secondaryText,
                      mb: 2.5,
                    }}
                  >
                    Every capability listed here is live across BunkMates as of December 18, 2026—from trip workspaces and AI-assisted itineraries to Play Store availability and updated legal protections.
                  </Typography>

                  {/* Jump to Release */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "18px",
                      backgroundColor: colors.surfaceInner,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                      mb: 2,
                    }}
                  >
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 750, color: colors.text, mb: 1.2 }}>
                      Jump to Release
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                      {RELEASE_TIMELINE.map((rel) => (
                        <Chip
                          key={rel.id}
                          label={`${rel.date.replace(/, \d{4}/, "")} (${rel.version})`}
                          size="small"
                          onClick={() => handleScrollToRelease(rel.id)}
                          sx={{
                            cursor: "pointer",
                            fontSize: "0.72rem",
                            fontWeight: 700,
                            borderRadius: "10px",
                            backgroundColor: rel.isLatest
                              ? (isDark ? emeraldTheme.dark.bg : emeraldTheme.light.bg)
                              : (isDark ? alpha(emeraldTheme.accent, 0.14) : emeraldTheme.light.container),
                            color: rel.isLatest
                              ? (isDark ? emeraldTheme.dark.text : emeraldTheme.light.text)
                              : (isDark ? emeraldTheme.accent : emeraldTheme.light.onContainer),
                            "&:hover": {
                              backgroundColor: emeraldTheme.accent,
                              color: "#00210E",
                            },
                          }}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* Explore & Legal Links */}
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: "18px",
                      backgroundColor: colors.surfaceInner,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Typography sx={{ fontSize: "0.82rem", fontWeight: 750, color: colors.text, mb: 0.4 }}>
                      Explore Live Surfaces
                    </Typography>
                    <Typography sx={{ fontSize: "0.76rem", color: colors.secondaryText, lineHeight: 1.6, mb: 1.5 }}>
                      Inspect live features, download the Android app, or review the updated legal policies published in our December 18, 2026 release.
                    </Typography>
                    <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                      <Button
                        onClick={() => navigate("/features")}
                        endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />}
                        sx={{
                          py: 0.6,
                          px: 1.8,
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 750,
                          fontSize: "0.78rem",
                          backgroundColor: isDark ? emeraldTheme.dark.bg : emeraldTheme.light.bg,
                          color: isDark ? emeraldTheme.dark.text : emeraldTheme.light.text,
                          "&:hover": {
                            backgroundColor: emeraldTheme.accent,
                            color: "#00210E",
                          },
                        }}
                      >
                        Features
                      </Button>
                      <Button
                        onClick={() => navigate("/terms")}
                        sx={{
                          py: 0.6,
                          px: 1.5,
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.78rem",
                          backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)",
                          color: colors.text,
                        }}
                      >
                        Terms of Service
                      </Button>
                      <Button
                        onClick={() => navigate("/privacy")}
                        sx={{
                          py: 0.6,
                          px: 1.5,
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.78rem",
                          backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)",
                          color: colors.text,
                        }}
                      >
                        Privacy Policy
                      </Button>
                      <Button
                        onClick={() => navigate("/community-guidelines")}
                        sx={{
                          py: 0.6,
                          px: 1.5,
                          borderRadius: "10px",
                          textTransform: "none",
                          fontWeight: 700,
                          fontSize: "0.78rem",
                          backgroundColor: isDark ? "rgba(255, 255, 255, 0.06)" : "rgba(0, 0, 0, 0.04)",
                          color: colors.text,
                        }}
                      >
                        Community Guidelines
                      </Button>
                    </Stack>
                  </Box>
                </Box>

                {/* Chronological Release Entries */}
                <Stack spacing={2}>
                  {RELEASE_TIMELINE.map((release) => (
                    <Box
                      key={release.id}
                      id={release.id}
                      sx={{
                        p: 2.4,
                        borderRadius: "20px",
                        backgroundColor: release.isLatest
                          ? (isDark ? alpha(emeraldTheme.accent, 0.08) : emeraldTheme.light.container)
                          : colors.surfaceInner,
                        border: release.isLatest
                          ? `1px solid ${alpha(emeraldTheme.accent, 0.4)}`
                          : "1px solid transparent",
                        boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                        scrollMarginTop: "110px",
                      }}
                    >
                      <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 1, mb: 1 }}>
                        <Chip
                          label={`${release.date} · ${release.version}`}
                          size="small"
                          sx={{
                            height: 24,
                            fontSize: "0.7rem",
                            fontWeight: 850,
                            letterSpacing: "0.04em",
                            borderRadius: "8px",
                            backgroundColor: release.isLatest
                              ? (isDark ? emeraldTheme.dark.bg : emeraldTheme.light.bg)
                              : (isDark ? emeraldTheme.dark.container : emeraldTheme.light.container),
                            color: isDark ? emeraldTheme.dark.text : emeraldTheme.light.onContainer,
                          }}
                        />
                        {release.isLatest && (
                          <Chip
                            label="LIVE RELEASE"
                            size="small"
                            sx={{
                              height: 22,
                              fontSize: "0.66rem",
                              fontWeight: 850,
                              letterSpacing: "0.06em",
                              borderRadius: "8px",
                              backgroundColor: emeraldTheme.accent,
                              color: "#00210E",
                            }}
                          />
                        )}
                      </Box>

                      <Typography
                        sx={{
                          fontSize: "0.98rem",
                          fontWeight: 800,
                          color: colors.text,
                          letterSpacing: "-0.02em",
                          mb: 0.5,
                        }}
                      >
                        {release.title}
                      </Typography>

                      <Typography
                        sx={{
                          fontSize: "0.8rem",
                          color: colors.secondaryText,
                          lineHeight: 1.55,
                          mb: 1.2,
                        }}
                      >
                        {release.summary}
                      </Typography>

                      <Stack spacing={0.8}>
                        {release.points.map((point, ptIdx) => (
                          <Box key={ptIdx} sx={{ display: "grid", gridTemplateColumns: "14px 1fr", gap: 1, alignItems: "start" }}>
                            <Typography sx={{ color: emeraldTheme.accent, fontSize: "0.85rem", lineHeight: 1.6, fontWeight: 900 }}>
                              •
                            </Typography>
                            <Typography sx={{ color: colors.secondaryText, fontSize: "0.82rem", lineHeight: 1.6 }}>
                              {point}
                            </Typography>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  ))}
                </Stack>
              </Box>

              <Divider sx={{ borderColor: colors.border, my: 3 }} />

              {/* Bottom Assurance Footer */}
              <Box
                sx={{
                  display: "flex",
                  flexDirection: { xs: "column", sm: "row" },
                  justifyContent: "space-between",
                  alignItems: { xs: "flex-start", sm: "center" },
                  gap: 2,
                }}
              >
                <Typography variant="caption" sx={{ color: colors.secondaryText, fontSize: "0.78rem" }}>
                  Current Live Release: December 18, 2026 · App v2.1.0 (Beta_2.12.0.000) · Available on Web & Google Play Store.
                </Typography>

                <Box sx={{ display: "flex", gap: 1.5 }}>
                  <Button
                    onClick={() => navigate("/bm-install")}
                    startIcon={<DownloadRoundedIcon sx={{ fontSize: 16 }} />}
                    sx={{
                      px: 2,
                      py: 0.6,
                      borderRadius: "10px",
                      textTransform: "none",
                      fontWeight: 750,
                      fontSize: "0.8rem",
                      backgroundColor: "#1f1f1f",
                      color: colors.text,
                      boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.11), 0 1px 0px rgba(0,0,0,0.1)",
                      "&:hover": {
                        backgroundColor: isDark ? "rgba(255, 255, 255, 0.08)" : "rgba(0, 0, 0, 0.04)",
                      },
                    }}
                  >
                    App Preview & Install
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>
    </Box>
  );
}
