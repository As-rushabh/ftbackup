import React from "react";
import { useParams, useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Container,
  Paper,
  Divider,
} from "@mui/material";

function OrganizerDetailsPage() {
  const { id } = useParams();
  const { state } = useLocation();

  if (!state) {
    return (
      <Typography color="error" sx={{ p: 3 }}>
        No organizer data found. Please visit from the list.
      </Typography>
    );
  }

  const organizer = state;

  return (
    <Box sx={{ pt: 0 }}>
      {/* Hero Section */}
      <Box
        sx={{
          position: "relative",
          height: "360px",
          overflow: "hidden",
          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `url(${organizer.OrganizerPhotopath})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(10px) brightness(0.6)",
            transform: "scale(1.1)",
            zIndex: 1,
          },
        }}
      >
        {/* Overlay */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.8))",
            zIndex: 2,
          }}
        />
        {/* Title */}
        <Box
          sx={{
            position: "relative",
            zIndex: 3,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "white",
            textAlign: "center",
            px: 2,
          }}
        >
          <Typography variant="h3" fontWeight="bold">
            {organizer.OrganizerName}
          </Typography>
          {organizer.OrganizerCompanyName && (
            <Typography variant="subtitle1" mt={1}>
              {organizer.OrganizerCompanyName}
            </Typography>
          )}
        </Box>
      </Box>

      {/* Floating Card */}
      <Container maxWidth="lg" sx={{ position: "relative", mt: -12, mb: 4 }}>
        <Paper
          elevation={3}
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: "center",
            p: 3,
            borderRadius: 3,
            bgcolor: "#fff",
            position: "relative",
            zIndex: 2,
          }}
        >
          {organizer.OrganizerPhotopath && (
            <Avatar
              src={organizer.OrganizerPhotopath}
              alt={organizer.OrganizerName}
              variant="rounded"
              sx={{
                width: { xs: 160, md: 240 },
                height: { xs: 160, md: 240 },
                mr: { md: 4 },
                mb: { xs: 2, md: 0 },
                borderRadius: 2,
                objectFit: "cover",
                boxShadow: 3,
              }}
            />
          )}
          <Box>
            <Typography
              variant="h4"
              fontWeight="bold"
              sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
            >
              {organizer.OrganizerName}
            </Typography>
            {organizer.OrganizerCompanyName && (
              <Typography
                variant="subtitle1"
                color="text.secondary"
                sx={{ textAlign: { xs: "center", sm: "center", md: "left" } }}
              >
                {organizer.OrganizerCompanyName}
              </Typography>
            )}

            <Box mt={2}>
              {organizer.ContactNumber && (
                <Typography>
                  <strong>Contact:</strong> {organizer.ContactNumber}
                </Typography>
              )}
              {organizer.Email && (
                <Typography>
                  <strong>Email:</strong> {organizer.Email}
                </Typography>
              )}
              {organizer.City && (
                <Typography>
                  <strong>City:</strong> {organizer.City}
                </Typography>
              )}
              {organizer.State && (
                <Typography>
                  <strong>State:</strong> {organizer.State}
                </Typography>
              )}
            </Box>
          </Box>
        </Paper>
      </Container>

      {/* About Section */}
      {organizer.AboutOrganizer && (
        <Container maxWidth="lg" sx={{ py: 6 }}>
          <Typography variant="h5" fontWeight="bold" gutterBottom>
            About the Organizer
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box
            sx={{
              textAlign: "justify",
              color: "text.secondary",
              fontSize: "1rem",
              fontFamily: "DM Sans, sans-serif",
              lineHeight: 1.6,
            }}
            dangerouslySetInnerHTML={{
              __html: organizer.AboutOrganizer,
            }}
          />
        </Container>
      )}
    </Box>
  );
}

export default OrganizerDetailsPage;
