import { Card, CardMedia, CardContent, Typography } from "@mui/material";
import { images } from "../../image";

const ArtistCard = ({ artist }) => {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={artist?.image || images.nofound}
        alt={artist?.name || "Unknown Artist"}
        onError={(e) => {
          e.target.src = images.nofound; // fallback if image fails to load
        }}
      />
      <CardContent>
        <Typography align="center" fontWeight="600">
          {artist?.name || "Unknown Artist"}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ArtistCard;
