import React from 'react';
import {
  Container, Box, Button, Card, CardContent, CardMedia, Typography,
  Divider, Grid
} from '@mui/material';
import ConfirmationNumberIcon from '@mui/icons-material/ConfirmationNumber';

function App() {
  return (
    <Container sx={{ mt: 4, position: 'relative' }}>
      {/* Top-right Button */}
      <Box sx={{ width: '20%', position: 'absolute', top: 0, right: 0 }}>
        <Button variant="outlined" color="error" sx={{ mt: 1, backgroundColor: 'white' }}>
          View Booking Info
        </Button>
      </Box>

      {/* Ticket Card */}
      <Card sx={{ width: '80%', display: 'flex', borderRadius: 2, gap: '20px', p: 2, mt: 5 }}>
        <Box sx={{width: '20px', height: '20px', backgroundColor: '#333333', position: 'absolute', top: 0,}}>
          
        </Box>

        <CardMedia
          component="img"
          sx={{ height: 250, width: 150, borderRadius: 2 }}
          image="https://in.bmscdn.com/events/moviecard/ET00416952.jpg" // Replace with your poster if needed
          alt="Movie Poster"
        />

        <Box sx={{ display: 'flex', flexDirection: 'column', flex: 1, borderLeft: '3px dashed rgba(0, 0, 0, 0.25)'}}>
          <CardContent sx={{ flex: '1 0 auto', px: 2, py: 0 }}>
            <Box display="flex" justifyContent="space-between">
              <Box>
                <Typography variant="h6">Jaat</Typography>
                <Typography variant="body2">2D</Typography>
                <Typography variant="body2" mt={1}>
                  Fri, 11 Apr 2025 | 10:15 PM
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Cinezza Multiplex: Jahangirpura, Surat
                </Typography>
                <Typography variant="body2">Quantity : 2</Typography>
                {/* <Typography variant="body2" mt={1}>
                  <ConfirmationNumberIcon sx={{ fontSize: 18, mr: 1 }} />
                  <strong>Executive: L-11, L-12</strong>
                </Typography> */}
                {/* <Typography variant="body2" mt={1}>
                  Screen 3
                </Typography> */}
              </Box>
              <Box>
                <Typography variant="subtitle2" align="right">M-Ticket</Typography>
              </Box>
            </Box>

            {/* Pricing Table */}
            <Divider sx={{ my: 1 }} />
            
            <Box>
              <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2">Ticket price</Typography>
                <Typography variant="body2">₹ 440.00</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={0.5}>
                <Typography variant="body2">Discount Amount</Typography>
                <Typography variant="body2">₹ 200.00</Typography>
              </Box>
              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography variant="body2">Convenience fees</Typography>
                <Typography variant="body2">₹ 70.80</Typography>
              </Box>

              <Divider sx={{ my: 1 }} />
              <Box display="flex" justifyContent="space-between">
                <Typography variant="subtitle1">Amount Paid</Typography>
                <Typography variant="subtitle1" fontWeight="bold">₹ 310.80</Typography>
              </Box>
            </Box>
            {/* <Divider sx={{ my: 2 }} /> */}
          </CardContent>  
        </Box>
        
      </Card>
      <Grid container spacing={2} sx={{p: 2}}>
              <Grid item xs={4} sx={{ color: '#333333'}}>
                <Typography variant="caption" display="block" gutterBottom>
                  BOOKING DATE & TIME
                </Typography>
                <Typography variant="body2">Apr 11 2025 09:45PM</Typography>
              </Grid>
              <Grid item xs={4} sx={{ color: '#333333'}}>
                <Typography variant="caption" display="block" gutterBottom>
                  PAYMENT METHOD
                </Typography>
                <Typography variant="body2">Credit/Debit Card</Typography>
              </Grid>
              <Grid item xs={4} sx={{ color: '#333333'}}>
                <Typography variant="caption" display="block" gutterBottom>
                  BOOKING ID
                </Typography>
                <Typography variant="body2">0091B6-0376EE</Typography>
              </Grid>
            </Grid>
    </Container>
  );
}

export default App;
