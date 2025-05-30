import React from "react";
import {
  Box,
  Grid,
  Typography,
  Avatar,
  Stack,
  Paper,
  useMediaQuery,
  useTheme,
  Tooltip,
} from "@mui/material";
import EmojiObjectsIcon from "@mui/icons-material/EmojiObjects";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SwiperCore from "swiper";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

SwiperCore.use([Navigation, Pagination, Autoplay]);

const Artist_Organizer = ({ Organizer, ArtistMaster, media }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  console.log(media);

  return (
    <Box>
      <Box sx={{ mt: 4 }}>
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
            mb: 3,
            maxWidth: 700,
          }}
        >
          <EmojiObjectsIcon sx={{ color: "#ff6f00", mr: 2 }} />
          <Typography>
            Seating is on a first come first serve basis in that respective
            section.
          </Typography>
        </Paper>

        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          loop={true}
          style={{ maxWidth: 800, borderRadius: 12 }}
        >
          {media.map((item) => (
            <SwiperSlide key={item.EventMaster_Venu_multipleImageid}>
              {item.Event_FileType === "Image" ? (
                <img
                  src={item.Event_FilePath}
                  alt="venue media"
                  style={{
                    width: "100%",
                    height: isMobile ? "250px" : "400px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/800x400?text=Media+Not+Found";
                  }}
                />
              ) : (
                <video
                  src={item.Event_FilePath}
                  autoPlay
                  muted
                  loop
                  controls
                  style={{
                    width: "100%",
                    height: isMobile ? "250px" : "400px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      {/* Organizer */}
      {Organizer && (
        <Stack spacing={0} sx={{ marginTop: 2 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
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
                }}
              >
                <Avatar
                  src={Organizer.OrganizerPhotopath || "no image"}
                  alt={Organizer.OrganizerName}
                  sx={{
                    width: 80,
                    height: 80,
                    margin: "20px auto",
                    transition: "transform 0.3s ease",
                    "&:hover": {
                      transform: "scale(1.1)",
                    },
                  }}
                />
                <Tooltip title={Organizer.OrganizerName}>
                  <Typography
                    fontWeight={600}
                    sx={{
                      fontSize: "12px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {Organizer.OrganizerName}
                  </Typography>
                </Tooltip>
              </Box>
            </Grid>
          </Grid>
        </Stack>
      )}

      {/* Artists */}
      {Array.isArray(ArtistMaster) && ArtistMaster.length > 0 && (
        <Stack spacing={0} sx={{ marginTop: 2 }}>
          <Typography variant="h6" fontWeight={600} gutterBottom>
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
                      margin: "20px auto",
                      transition: "transform 0.3s ease",
                      "&:hover": {
                        transform: "scale(1.1)",
                      },
                    }}
                  />
                  <Typography
                    fontWeight={600}
                    sx={{
                      fontSize: "12px",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {artist.ArtistName}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Stack>
      )}
    </Box>
  );
};

export default Artist_Organizer;
