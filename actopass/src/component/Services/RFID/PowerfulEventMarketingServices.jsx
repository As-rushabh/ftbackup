import React from 'react';
import { Container, Box, Typography, Button, useTheme, useMediaQuery } from '@mui/material';
import { images } from '../../image';

export default function PowerfulEventMarketingServices() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container maxWidth="lg" sx={{ pt: 3, pb: 3 }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: isMobile ? 'column-reverse' : 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
        }}
      >
        {/* Image Section */}
        <Box
          sx={{
            width: { xs: '100%', md: '45%' },
            textAlign: isMobile ? 'center' : 'left',
            mt: isMobile ? 2 : 0,
          }}
        >
          <Box
            component="img"
            src={images.powerfuleventmarketingservices}
            alt="Invitation Box"
            sx={{
              width: '100%',
              height: 'auto',
            }}
          />
        </Box>

        {/* Text Section */}
        <Box
          sx={{
            width: { xs: '100%', md: '45%' },
            textAlign: 'left',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
            Powerful Event Marketing Services
          </Typography>
          <Typography variant="body1" sx={{ mb: 3, color: '#555' }}>
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.
          </Typography>
          <Button variant="outlined" >Chat with Us</Button>
        </Box>
      </Box>
    </Container>
  );
}
