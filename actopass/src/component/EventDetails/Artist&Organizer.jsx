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
import CardSlider from "./CardSlider";

const Artist_Organizer = ({ Organizer, ArtistMaster }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box>
      <Box sx={{ mt: { xs: 0, md: 0 } }}>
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
            mt: 2,
            maxWidth: 700,
          }}
        >
          <EmojiObjectsIcon sx={{ color: "#ff6f00", mr: 2 }} />
          <Typography>
            Seating is on a first come first serve basis in that respective
            section.
          </Typography>
        </Paper>
      </Box>

      <CardSlider title="Organizer" items={[Organizer]} type="organizer" />
      <CardSlider title="Artists" items={ArtistMaster} type="artist" />
    </Box>
  );
};

export default Artist_Organizer;
