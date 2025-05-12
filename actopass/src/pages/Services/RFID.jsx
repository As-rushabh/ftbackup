import React from 'react';
import { Container, Box, Typography, useMediaQuery, useTheme } from '@mui/material';
import listbgprint from "/src/images/Services/printingservice/firstbannersection.png";
import listbgMobileprint from "/src/images/Services/printingservice/firstbannersection.png";
import RFIDCashlessSolutions from '../../component/Services/RFID/RFIDCashlessSolutions.JSX';
import ComprehensiveRFIDScanSolutions from '../../component/Services/RFID/ComprehensiveRFIDScanSolutions';
import PowerfulEventMarketingServices from '../../component/Services/RFID/PowerfulEventMarketingServices';
// import RFIDFaq from '../../component/Services/RFID/RFIDFaq';
import FooterBanner from '../../component/FooterBanner/FooterBanner';

export default function RFID() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <>
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            minHeight: 'auto',
            backgroundImage: `url(${isMobile ? listbgMobileprint : listbgprint})`, // You can change this
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            overflow: 'hidden',
            boxShadow: 3,
            my: 4,
            px: 2,
            py: 11
          }}
        >
          <Box
            sx={{
              flex: 1,
              // bgcolor: 'rgba(0, 0, 0, 0.7)',
              display: 'flex',
              justifyContent: 'flexStart',
              alignItems: 'center',
              px: 4,
              py: isMobile ? 4 : 0,
            }}
          >
            <Typography variant="body1" sx={{ color: '#fff', maxWidth: 500 }}>
              Welcome to our world-class event ticketing solution! At Actopass, we are the industry leaders in providing exceptional ticketing services and marketing solutions for events and attractions. With our comprehensive suite of tools and expertise, we ensure your events are set up for unparalleled success.
            </Typography>
          </Box>

          
        </Box>
      </Container>

      <RFIDCashlessSolutions />
      <PowerfulEventMarketingServices />
      <ComprehensiveRFIDScanSolutions />
      {/* <RFIDFaq /> */}

      <FooterBanner/>
    </>
  )
}
