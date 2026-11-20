import React, { useEffect, useState } from "react";
import {
  Box,
  Container,
  Typography,
  Avatar,
  Button,
  Paper,
  Rating,
  TextField,
  Stack,
  CircularProgress,
  Snackbar,
  Alert,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { db, auth } from "../firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth"; 

// Reviews collection path: now directly under the root of Firestore
const REVIEWS_COLLECTION_PATH = ["reviews"];

export default function DownloadPage() {
  // --- Firebase Auth State Management ---
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);

  useEffect(() => {
    // Listener for Firebase Auth state changes
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setIsAuthLoading(false);
    });
    return () => unsubscribe(); // Cleanup subscription on unmount
  }, []);
  // ------------------------------------

  // Reviews
  const [reviews, setReviews] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [reviewsError, setReviewsError] = useState(null);
  const [newRating, setNewRating] = useState(5);
  const [newText, setNewText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState({ open: false, severity: "success", message: "" });

  // --- Reviews listener (top-level 'reviews' collection) ---
  useEffect(() => {
    setLoadingReviews(true);
    try {
      const reviewsCol = collection(db, ...REVIEWS_COLLECTION_PATH);
      const q = query(reviewsCol, orderBy("createdAt", "desc"));
      const unsub = onSnapshot(
        q,
        (snapshot) => {
          const arr = [];
          snapshot.forEach((d) => arr.push({ id: d.id, ...d.data() }));
          setReviews(arr);
          setLoadingReviews(false);
        },
        (err) => {
          console.error("Failed to load reviews:", err);
          setReviewsError("Failed to load reviews.");
          setLoadingReviews(false);
        }
      );
      return () => unsub();
    } catch (err) {
      console.error("Reviews listener setup failed:", err);
      setReviewsError("Failed to load reviews.");
      setLoadingReviews(false);
      return () => {};
    }
  }, []);

  const handleSubmitReview = async () => {
    // Prevent submission while auth state is being determined
    if (isAuthLoading) {
      setToast({ open: true, severity: "info", message: "Checking sign-in status, please wait." });
      return;
    }
    
    const current = auth.currentUser;
    if (!current) {
      setToast({ open: true, severity: "warning", message: "Please sign in to submit a review." });
      return;
    }

    if (!newText.trim()) {
      setToast({ open: true, severity: "warning", message: "Write a short review first." });
      return;
    }

    setSubmitting(true);
    try {
      // Use the top-level reviews collection for submitting
      const reviewsCol = collection(db, ...REVIEWS_COLLECTION_PATH);
      await addDoc(reviewsCol, {
        userId: current.uid,
        userName: current.displayName || "Anonymous",
        userPhotoURL: current.photoURL || null,
        rating: Number(newRating),
        text: newText.trim(),
        createdAt: serverTimestamp(),
      });
      setNewText("");
      setNewRating(5);
      setToast({ open: true, severity: "success", message: "Thanks! Your review was posted." });
    } catch (error) {
      console.error("Failed to submit review:", error);
      setToast({ open: true, severity: "error", message: "Failed to submit. Try again." });
    } finally {
      setSubmitting(false);
    }
  };

  // Determine if the submit button should be disabled globally
  const isSubmitDisabled = submitting || isAuthLoading || !newText.trim();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#000",
        color: "#fff",
      }}
    >
      <Container maxWidth="md" sx={{ py: 6, zIndex: 9, position: "relative" }}>
        {/* Reviews */}
        <Typography variant="h6" fontWeight={700} gutterBottom>Reviews</Typography>
        <Paper sx={{ p: 3, mb: 3, borderRadius: 3, background: "#11111185" }}>
          <Stack spacing={1}>
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <Rating 
                value={newRating} 
                onChange={(e, v) => setNewRating(v || 0)} 
                sx={{ color: "#ffd700" }} 
                disabled={isAuthLoading || !currentUser} 
                precision={0.5}
              />
              <Button 
                variant="contained" 
                endIcon={submitting ? <CircularProgress size={16} sx={{ color: "#fff" }} /> : <SendIcon />} 
                disabled={isSubmitDisabled} 
                onClick={handleSubmitReview} 
                sx={{ background: "#cdcdcd47", "&:hover": { background: "#1b1b1bff" }, color: "#ffffffff", borderRadius: 2, fontWeight: 600 }}
              >
                {isAuthLoading ? "Loading Auth..." : (currentUser ? "Submit" : "Sign In to Submit")}
              </Button>
            </Box>
            <TextField 
              placeholder={isAuthLoading 
                ? "Checking user status..." 
                : (currentUser ? "Share your experience..." : "Sign in to leave a review.")
              } 
              multiline 
              minRows={2} 
              value={newText} 
              onChange={(e) => setNewText(e.target.value)} 
              fullWidth 
              variant="outlined" 
              size="small" 
              disabled={isAuthLoading || !currentUser}
              sx={{ "& .MuiOutlinedInput-root": { background: "#1a1a1a", color: "#fff", "& fieldset": { borderColor: "#333" }, "&:hover fieldset": { borderColor: "#555" }, "&.Mui-focused fieldset": { borderColor: "#00c6ff" } } }} 
            />
          </Stack>
        </Paper>

        {loadingReviews ? (
          <Box display="flex" justifyContent="center" py={4}><CircularProgress /></Box>
        ) : reviewsError ? (
          <Alert severity="error">{reviewsError}</Alert>
        ) : (
          reviews.map((review) => (
            <Paper key={review.id} sx={{ p: 2, mb: 2, borderRadius: 3, background: "#111", border: "1px solid #1f1f1f" }}>
              <Box display="flex" alignItems="center" mb={1}>
                <Avatar src={review.userPhotoURL || undefined} sx={{ width: 36, height: 36, mr: 1, bgcolor: "#333" }}>
                  {!review.userPhotoURL && (review.userName ? review.userName.charAt(0) : "U")}
                </Avatar>
                <Box>
                  <Typography variant="body2" fontWeight={600} sx={{ color: "#fff" }}>{review.userName || "Anonymous"}</Typography>
                  <Rating 
                    value={review.rating || 0} 
                    size="small" 
                    readOnly 
                    sx={{ color: "#ffd700" }} 
                    precision={0.5}
                  />
                </Box>
              </Box>
              <Typography variant="body2" sx={{ color: "#aaa" }}>{review.text}</Typography>
            </Paper>
          ))
        )}
      </Container>

      {/* Toast */}
      <Snackbar open={toast.open} autoHideDuration={3500} onClose={() => setToast((t) => ({ ...t, open: false }))} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert onClose={() => setToast((t) => ({ ...t, open: false }))} severity={toast.severity} sx={{ width: "100%" }}>
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
