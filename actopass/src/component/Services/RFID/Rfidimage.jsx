import React from 'react';
import { Box, Typography, Button, Grid, Container } from '@mui/material';
import { images } from '../../image';

const Rfidimage = () => {
  return (
    <Box
      sx={{
        backgroundImage: `url(${images.rfidbg})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box textAlign="center" mb={6}>
          <img src={images.rfidpass} alt="Logo" style={{ width: 60 }} />
          <Typography variant="h5" fontWeight="bold" mt={2}>
            RFID PASS System
          </Typography>
          <Typography variant="subtitle1" color="text.secondary" mb={2}>
            User Manual of online Pass issuance system
          </Typography>
          <Button variant="contained" sx={{ backgroundColor: '#AE40FF', '&:hover': { backgroundColor: '#932EDB' } }}>
            Chat with Us
          </Button>
        </Box>

        {/* RFID Image + Explanation */}
        <Grid container spacing={4} alignItems="center" justifyContent="center" mb={6}>
          <Grid item xs={12} md={6}>
            <img
              src={images.rfidmachine}
              alt="RFID Scan"
              style={{ width: '100%', maxWidth: 500 }}
            />
          </Grid>
          <Grid item xs={12} md={6} style={{ textAlign: "center" }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              What is the purpose of an RFID system, and How does it work?
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Before the ticket is printed, the RFID data is encoded on the tag. When encoding is completed, the ticket is
              fed forward for printing. An error message prints over the ticket if the tag does not read or its data does
              not verify, voiding the ticket for use.
            </Typography>
          </Grid>
        </Grid>

        {/* Icons Section */}
        <Grid container spacing={4} justifyContent="space-evenly" alignItems="center">
          <Grid item xs={4} sm={2}>
            <img src={images.rfidone} alt="Step 1" style={{ width: "150px", height: "150px" }} />
          </Grid>
          <Grid item xs={4} sm={2}>
            <img src={images.rfidarrow} alt="Step 1" style={{ width: "40px", height: "20px" }} />
          </Grid>
          <Grid item xs={4} sm={2}>
            <img src={images.rfidtwo} alt="Step 2" style={{ width: "150px", height: "150px" }} />
          </Grid>
          <Grid item xs={4} sm={2}>
            <img src={images.rfidarrow} alt="Step 1" style={{ width: "40px", height: "20px" }} />
          </Grid>
          <Grid item xs={4} sm={2}>
            <img src={images.rfidthree} alt="Step 3" style={{ width: "150px", height: "150px" }} />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Rfidimage;
