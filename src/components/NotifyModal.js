import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  TextField,
  Button,
  Typography,
  Box,
  IconButton,
  CircularProgress,
  Fade,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import { saveToHypeList } from "./HypeListService";

export default function NotifyModal({ open, onClose, user, onSubscribed }) {
  const [name, setName] = useState(user?.displayName || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError("");

    const targetEmail = (user?.email || email || "").trim();
    const targetName = (user?.displayName || name || "").trim();

    if (!targetEmail || !/\S+@\S+\.\S+/.test(targetEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      await saveToHypeList({
        name: targetName || "Friend",
        email: targetEmail,
        uid: user?.uid || null,
      });

      const key = `bm_hype_subscribed_${user?.uid || targetEmail}`;
      localStorage.setItem(key, "true");

      setSuccess(true);
      if (onSubscribed) onSubscribed();

      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 1800);
    } catch (err) {
      console.error("Hype list subscription failed:", err);
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      TransitionComponent={Fade}
      transitionDuration={300}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          background: "rgba(5, 10, 25, 0.48)",
          backdropFilter: "blur(20px)",
          border: "0px solid rgba(56, 189, 248, 0.3)",
          boxShadow: "inset 0 0px 12px rgba(255, 255, 255, 0.18)",
          borderRadius: 10,
          p: 2,
          color: "#fff",
        },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <AcUnitIcon sx={{ color: "#38bdf8", fontSize: 24 }} />
          <Typography variant="h6" fontWeight={700} sx={{ color: "#fff", fontSize: "1.1rem" }}>
            Winter Special 2026
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" sx={{ color: "rgba(255,255,255,0.7)", "&:hover": { color: "#fff" } }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      <DialogContent sx={{ px: 1, py: 2 }}>
        {success ? (
          <Box sx={{ textAlign: "center", py: 3 }}>
            <CheckCircleOutlineIcon sx={{ fontSize: 56, color: "#4ade80", mb: 1.5 }} />
            <Typography variant="h6" fontWeight={700} sx={{ color: "#fff", mb: 1 }}>
              You're on the Hype List!
            </Typography>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.7)" }}>
              We'll notify you as soon as the Winter Special drops on Dec 10, 2026 at 08:30 PM IST.
            </Typography>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit}>
            <Typography variant="body2" sx={{ color: "rgba(255,255,255,0.8)", mb: 2.5, lineHeight: 1.5 }}>
              Be the first to unlock exclusive features, early access perks, and special drops when we launch on <b>Dec 10, 2026 at 08:30 PM IST</b>.
            </Typography>

            {!user && (
              <TextField
                fullWidth
                label="Your Name"
                placeholder="Alex Morgan"
                value={name}
                onChange={(e) => setName(e.target.value)}
                variant="outlined"
                margin="dense"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonOutlineIcon sx={{ color: "rgba(255,255,255,0.5)" }} />
                    </InputAdornment>
                  ),
                  sx: {
                    color: "#fff",
                    borderRadius: 4.5,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    "& fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
                    "&:hover fieldset": { borderColor: "#38bdf8" },
                    "&.Mui-focused fieldset": { borderColor: "#38bdf8" },
                  },
                }}
                InputLabelProps={{ sx: { color: "rgba(255,255,255,0.6)" } }}
              />
            )}

            <TextField
              fullWidth
              required
              type="email"
              label="Email Address"
              placeholder="you@example.com"
              value={user?.email || email}
              disabled={Boolean(user?.email)}
              onChange={(e) => setEmail(e.target.value)}
              variant="outlined"
              margin="dense"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailOutlinedIcon sx={{ color: "rgba(255,255,255,0.5)" }} />
                  </InputAdornment>
                ),
                sx: {
                  color: "#fff",
                  borderRadius: 4.5,
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  "& fieldset": { borderColor: "rgba(255, 255, 255, 0.2)" },
                  "&:hover fieldset": { borderColor: "#38bdf8" },
                  "&.Mui-focused fieldset": { borderColor: "#38bdf8" },
                },
              }}
              InputLabelProps={{ sx: { color: "rgba(255,255,255,0.6)" } }}
              helperText={user?.email ? "Using your signed-in email address" : ""}
              FormHelperTextProps={{ sx: { color: "rgba(56, 189, 248, 0.8)" } }}
            />

            {error && (
              <Typography variant="caption" sx={{ color: "#f87171", display: "block", mt: 1 }}>
                {error}
              </Typography>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
              sx={{
                mt: 3,
                py: 1.3,
                borderRadius: "999px",
                fontWeight: 700,
                textTransform: "none",
                fontSize: "0.95rem",
                background: "linear-gradient(90deg, #0284c7 0%, #38bdf8 100%)",
                color: "#000",
                boxShadow: "none",
                "&:hover": {
                  background: "linear-gradient(90deg, #0369a1 0%, #0284c7 100%)",
                  color: "#fff",
                },
              }}
            >
              {loading ? (
                <CircularProgress size={22} sx={{ color: "#000" }} />
              ) : user ? (
                "Save My Spot on Hype List"
              ) : (
                "Notify Me"
              )}
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}
