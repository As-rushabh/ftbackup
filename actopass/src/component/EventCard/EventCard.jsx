import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
  Tooltip,
  Stack,
  Fade,
  Grid,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { parse, format } from "date-fns";
import { MdCurrencyRupee, MdLocationOn } from "react-icons/md";
import { AiOutlineCalendar } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
import { images } from "../image";
import { theme } from "../../utils/Fonts";
import { Opacity } from "@mui/icons-material";
export default function EventCard({ data }) {
  const navigate = useNavigate();
  const handleClick = () => {
    if (data?.EventMasterid) {
      data.Ispremium
        ? navigate(`/navratri/${data.EventMasterid}`)
        : navigate(`/event/${data.EventMasterid}`);
    }
  };

  const image = data?.EventMainImage || data?.image || images.nofound;

  const price = Number(data?.MIN_Price || data?.MinumPrice || data?.price || 0);
  const formattedPrice = price.toLocaleString("en-IN");

  const rawDate = data?.EventStartDate?.trim();
  const cleanedDateStr = rawDate?.replace(/\s+/g, " ");

  const parsedDate = parse(cleanedDateStr, "MMM d yyyy h:mmaaa", new Date());

  const shortFormat = !isNaN(parsedDate)
    ? format(parsedDate, "dd MMM yyyy")
    : "Coming Soon";

  const title = data?.EventName || data?.title || "Untitled Event";
  const location = data?.AddressLandMark || data?.CityName || "India";

  const daysLeft = data?.DaysLeft;
  const tags = data?.TAGMASTERID || data?.TagName || "";

  const randomColor = data?.RandomColor || "#E3F2FD";

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Grid size={{ xs: 6, sm: 4, md: 3 }} sx={styles.gridItem}>
      <Card onClick={handleClick} sx={styles.card}>
        <CardMedia
          component="img"
          image={image || images.nofound}
          onError={(e) => (e.target.src = images.nofound)}
          alt={title}
          sx={styles.cardMedia}
        />
        <CardContent
          sx={{ p: { xs: "10px !important", md: "16px !important" } }}
        >
          <Tooltip title={title}>
            <Typography
              variant={isMobile ? "subtitle2" : "subtitle1"}
              sx={styles.eventName}
            >
              {title}
            </Typography>
          </Tooltip>

          <Stack
            mt={{ xs: 0, md: 1 }}
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: { xs: "baseline", md: "center" },
              flexDirection: { xs: "column", md: "row" },
              justifyContent: { xs: "center", md: "space-between" },
            }}
          >
            <Stack direction="row" alignItems="center" spacing={0.5}>
           
              <Typography variant="body1" sx={styles.price}>
                <b>Rs. {formattedPrice}</b>
              </Typography>
            </Stack>

            <Typography variant="body2" sx={styles.dateTime}>
              {shortFormat}
            </Typography>
          </Stack>
        </CardContent>
      </Card>
    </Grid>
  );
}

const styles = {
  gridItem: {
    borderRadius: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.08)",
    transition: "transform 0.25s ease, box-shadow 0.25s ease",
    "&:hover": {
      transform: "scale(1.015)",
      boxShadow: "0 4px 8px rgba(0,0,0,0.1), 0 6px 20px rgba(0,0,0,0.1)",
    },
    border: "1px solid #e8acfbff",
    overflow: "hidden",
  },
  card: {
    width: "100%",
    overflow: "hidden",
    boxShadow: "none",
    cursor: "pointer",
    backgroundColor: "#fff",
  },
  cardMedia: {
    width: "100%",
    height: "auto",
    objectFit: "cover",
    borderBottom: "1px solid #eee",
  },
  eventName: {
    fontWeight: 500,
    display: "-webkit-box",
    WebkitLineClamp: 1,
    WebkitBoxOrient: "vertical",
    overflow: "hidden",
    textOverflow: "ellipsis",
    cursor: "default",
    lineHeight: 1.4,
    mb: { xs: 0, md: 1 },
  },
  address: {
    display: "flex",
    alignItems: "center",
    color: theme.palette.text.secondary,
    mb: 1,
    "@media (max-width:899px)": {
      display: "none",
    },
  },
  price: {
    fontWeight: 500,
    color: theme.palette.text.primary,
  },
  dateTime: {
    fontWeight: 500,
    color: theme.palette.text.primary,
  },
};
