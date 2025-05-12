export const ArtistCard = ({ artist }) => (
  <Card
    sx={{
      maxWidth: 250,
      borderRadius: 3,
      boxShadow: 3,
      p: 2,
    }}
  >
    <CardMedia
      component="img"
      height="180"
      image={artist.ArtistImage}
      alt={artist.ArtistName}
      sx={{ borderRadius: 2 }}
    />
    <CardContent>
      <Typography variant="h6" fontWeight={600}>
        {artist.ArtistName}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {artist.ArtistOccupation}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        mt={1}
        sx={{ fontSize: "13px" }}
      >
        {artist.ArtistAbout}
      </Typography>
    </CardContent>
  </Card>
);
