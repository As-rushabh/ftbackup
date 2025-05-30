// Import necessary components and icons
import React from "react";
import { Box, Grid, Typography, Avatar, Stack, Paper } from "@mui/material";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects"; // Import EmojiObjectsIcon

const Artist_Organizer = ({ Organizer, ArtistMaster }) => {
  return (
    <Box>
      {/* You Should Know */}
      <Typography variant="h6" fontWeight={600} gutterBottom>
        You Should Know
      </Typography>
      <Paper
        elevation={0}
        sx={{
          display: "flex",
          alignItems: "center",
          bgcolor: "#fff5f0",
          borderRadius: 2,
          px: 2,
          py: 1.5,
          mb: 4,
          maxWidth: 700,
        }}
      >
        <EmojiObjectsIcon sx={{ color: "#ff6f00", mr: 2 }} />
        <Typography>
          Seating is on a first come first serve basis in that respective
          section.
        </Typography>
      </Paper>

      {/* Organizer */}
      {Organizer && (
        <Stack spacing={0} sx={{ marginTop: 2 }}>
          <Typography
            variant="h6"
            fontWeight={600}
            gutterBottom
            textAlign="left"
          >
            Organizer
          </Typography>
          <Grid container justifyContent="left">
            <Grid item xs={12} sm={6} md={4} lg={3}>
              <Box
                sx={{
                  textAlign: "center",
                  cursor: "pointer",
                  borderRadius: 3,
                  width: 100,
                  height: "auto",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  backgroundColor: "#f7f7f7"
                }}
              >
                <Avatar
                  src={
                    Organizer.OrganizerPhotopath ||
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY_SWYl0g1FVsROYA9yFW-w8wwaqlVwwuu-DRV-hzhe4r8MMLHLPUTYiH-iAJjnlwVnq4&usqp=CAU"
                  }
                  alt={Organizer.OrganizerName}
                  sx={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    margin: "20px auto",
                  
                    transition: "transform 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.1)",
                    },
                  }}
                />
                <Typography fontWeight={600} sx={{ fontSize: "12px" }}>
                  {Organizer.OrganizerName}
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Stack>
      )}

      {/* Artists */}
      {Array.isArray(ArtistMaster) && ArtistMaster.length > 0 && (
        <>
          <Stack spacing={0} sx={{ marginTop: 2 }}>
            <Typography
              variant="h6"
              fontWeight={600}
              gutterBottom
              textAlign="left"
            >
              Artists
            </Typography>
            <Grid container justifyContent="left">
              {ArtistMaster.map((artist) => (
                <Grid
                  item
                  xs={12}
                  sm={6}
                  md={4}
                  lg={3}
                  key={artist.ArtistMasterid}
                >
                  <Box
                    sx={{
                      textAlign: "center",
                      cursor: "pointer",
                      borderRadius: 3,
                      width: 100,
                      height: "auto",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                    }}
                  >
                    <Avatar
                      src={
                        artist.ArtistImage ||
                        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTY_SWYl0g1FVsROYA9yFW-w8wwaqlVwwuu-DRV-hzhe4r8MMLHLPUTYiH-iAJjnlwVnq4&usqp=CAU"
                      }
                      alt={artist.ArtistName}
                      sx={{
                        width: 80,
                        height: 80,
                        borderRadius: "50%",
                        margin: "20px auto",
                        transition: "transform 0.3s ease",
                        "&:hover": {
                          transform: "scale(1.1)",
                        },
                      }}
                    />
                    <Typography fontWeight={600} sx={{ fontSize: "12px" }}>
                      {artist.ArtistName}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Stack>
        </>
      )}
    </Box>

  );
};

export default Artist_Organizer;
