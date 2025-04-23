import { useParams } from "react-router-dom";
import {
  Box,
  Typography,
  Avatar,
  Container,
  Paper,
  Grid,
  Divider,
} from "@mui/material";
import { useGetartistQuery } from "../../Redux/Apislice/Artist";

const mockArtist = {
  ArtistName: "Purva Mantri",
  ArtistImage:
    "https://actopass.co.in/cdn/shop/files/purvamantripicture_600x600.jpg?v=1734433992",
  DOB: "August 7, 1992",
  Gender: "Female",
  Nationality: "Indian",
  Occupation:
    "Purva Mantri is an Indian pop and playback singer known for hits like Kala Sha Kala and Raanjhan Ve. She adds a unique touch to her performances by playing the puneri dhol.",
  Religion: "Information about her religion is not publicly specified",
  Bio: `Awarded as Singer Performer of the year 2015 by IBM, versatile vocalist & multifaceted performer, Purva first came into the spotlight when she had crooned for the opening sequences of popular TV shows like 'Balika Vadhu' and 'Yeh rishta kya kehlata hai.'
  
She has shared stage with Sonu Nigam, Vishal n Shekhar, Rahat Fateh Ali Khan, Kunal Ganjawaala, Bappi Lahiri, Rahul Vaidya, Abhijeet Sawant, Krishna Beuraa, Sriram Iyer and many others.

She is among the top 3 finalists of close-up websinger 2015. Purva Indian Shakira (as she has been named) is one of the most talented live wire performers across the nation.`,
};

const ArtistDetailsPage = () => {
  const { id } = useParams();
  const { data: artists = [], isLoading } = useGetartistQuery();

  const artist = artists.find((a) => a.ArtistMasterid?.toString() === id);

  if (isLoading) return <div>Loading...</div>;
  if (!artist) return <div>Artist not found</div>;
  return (
    <Box>
      {/* Header */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #7659df, #ad9d9d)",
          color: "white",
          py: 6,
          textAlign: "center",
        }}
      >
        <Typography variant="h3" fontWeight="bold">
          {artist.ArtistName}
        </Typography>
        <Typography variant="subtitle1" mt={1}>
          {artist.ArtistOccupation}
        </Typography>
      </Box>

      {/* Details Card */}
      <Box sx={{ bgcolor: "#f9f9f9", py: 6 }}>
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            {/* Artist Image */}
            <Grid item xs={12} md={4}>
              <Avatar
                src={artist.ArtistImage}
                alt={artist.ArtistName}
                variant="rounded"
                sx={{
                  width: "100%",
                  height: "300px",
                  aspectRatio: "3/4",
                  objectFit: "cover",
                  borderRadius: 2,
                }}
              />
            </Grid>

            {/* Artist Info */}
            <Grid item xs={12} md={8}>
              <Typography variant="h5" fontWeight="bold" gutterBottom>
                Name : {artist.ArtistName}
              </Typography>

              <Box mt={2}>
                <Typography sx={{ mb: 1 }}>
                  <strong>Date of Birth :</strong> {artist.DOB}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Gender :</strong> {artist.Gender}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Nationality :</strong> {artist.Nationality}
                </Typography>
                <Typography sx={{ mb: 1 }}>
                  <strong>Occupation :</strong> {artist.ArtistOccupation}
                </Typography>
                <Typography>
                  <strong>Religion :</strong> {artist.Religion}
                </Typography>
              </Box>
            </Grid>
          </Grid>

          <Divider sx={{ my: 5 }} />

          {/* Biography Section */}
          <Box>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              About
            </Typography>
            <Typography
              fontSize="1rem"
              color="text.secondary"
              sx={{ whiteSpace: "pre-line", textAlign: "justify" }}
            >
              {artist.ArtistAbout}
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default ArtistDetailsPage;
