import React from 'react'
import { Container, Box, Typography, Button, useTheme, useMediaQuery } from '@mui/material';

import { images } from '../../image';

export default function RFIDCashlessSolutions() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="lg" sx={{ pt: 3, pb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        {/* Left Content */}
        <Box
          sx={{
            width: { xs: '100%', md: '45%' },
            textAlign: 'left',
            mb: isMobile ? 0 : 0, // no margin on mobile
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
          RFID Cashless Solutions
          </Typography>
          <Typography variant="body1" sx={{ mb: 2, color: '#555' }}>
          Enable cashless transactions during your event using RFID Technology. Event goers will be provided RFID wristbands that are scannable by our Access Control App. This can be used for purchases, redeeming vouchers and access control accreditation.
          </Typography>
          <Button variant="outlined">Chat with Us</Button>
        </Box>

        {/* Right Image */}
        <Box
          sx={{
            width: { xs: '100%', md: '45%' },
            textAlign: isMobile ? 'center' : 'right',
            mt: isMobile ? 2 : 0, // optional spacing below text only for mobile
          }}
        >
          <Box
            component="img"
            src={images.comprehensiverfidscansolutions}
            alt="Ticket Sample"
            sx={{
              maxWidth: '100%',
              height: 'auto',
            }}
          />
        </Box>
      </Box>
    </Container>
  );
}
