import { Card, CardMedia, CardContent, Typography } from "@mui/material";

const ArtistCard = ({ artist }) => {
  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
      <CardMedia
        component="img"
        height="200"
        image={artist.image}
        alt={artist.name}
      />
      <CardContent>
        <Typography align="center" fontWeight="600">
          {artist.name}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ArtistCard;
