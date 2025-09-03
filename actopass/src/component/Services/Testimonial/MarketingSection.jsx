import {
  Box,
  Button,
  Container,
  Divider,
  Typography,
  useMediaQuery,
  useTheme,
  Grid,
} from "@mui/material";

import React from "react";
import { images } from "../../image";
// import { green } from '@mui/material/colors';
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

export default function MarketingSection() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box>
      <Container>
        {/* Header Text Section */}
        <Box sx={{ textAlign: "center", px: 2 }}>
          <Typography
            variant={isMobile ? "h6" : "h5"}
            sx={{ my: 2, fontWeight: 600 }}
          >
            Trusted by Event Organisers Across India
          </Typography>
          <Typography
            variant={isMobile ? "body1" : "body1"}
            sx={{ my: 2, color: "#a1a1a1" }}
          >
            The success of your events serves as a barometer for our success.
            Here are the organisers' thoughts on FastTicket.
          </Typography>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "#c95df7",
              color: "#fff",
              my: 2,
              px: 4,
              py: 1,
              fontWeight: 600,
            }}
            onClick={() => window.open("https://wa.me/919898953581", "_blank")}
          >
            Chat with Us
          </Button>
        </Box>

        {/* Background Image Box */}
        <Box
          sx={{
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            backgroundImage: `url(${images.herosectionimage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            overflow: "hidden",
            mt: 4,
            px: 2,
            py: { xs: 8, sm: 12, md: 18 },
            borderRadius: 3,
          }}
        />

        {/* <Box sx={{ my: 4, display: 'flex' }}>
            <Box sx={{ backgroundColor: 'black', p: 2, width: '100%', borderRadius: '10px', display: 'flex' }}>
                <Box sx={{ width: '50%', color: 'white', px: 2 }}>   
                    <Typography variant='h5' sx={{ my: 2 }}>
                        What Makes the Services Industry Different?
                    </Typography>
                    <Typography variant='body1'  sx={{ my: 2 }}>
                        The services industry sets itself apart by delivering value
                        through expertise, experiences, and customized solutions
                        instead of tangible products. Its success hinges on
                        customer satisfaction, trust, and seamless interactions.
                        In today's world, performance marketing plays a crucial
                        role in amplifying visibility and driving results, making
                        service delivery more efficient and measurable.
                    </Typography>
                </Box>

                <Box sx={{ width: '50%', backgroundColor: 'white', px: 4, borderRadius: '5px' }}>
                    <Typography variant='h5' sx={{ my: 2 }}>
                        What Makes the Services Industry Different?
                    </Typography>
                    <Typography variant='body1' sx={{ my: 2, pl: 2 }}>
                        <ul sx={{ listStyleType: 'none' }}>
                            <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>
                                                        <li>
                                Integrated document management
                            </li>

                        </ul>
                    </Typography>
                </Box>
            </Box>
        </Box> */}

        <Box sx={{ display: "flex", mt: 0, mb: 4 }}>
          <Box
            sx={{
              backgroundColor: "black",
              p: 2,
              width: "100%",
              borderRadius: "10px",
              display: "flex",
              flexDirection: { xs: "column", md: "row" }, // Column on mobile/tablet, row on desktop
            }}
          >
            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
                color: "white",
                px: 4,
                mb: { xs: 3, md: 0 }, // Margin bottom on small screens
              }}
            >
              <Typography variant="h6" sx={{ my: 2 }}>
                Why Organisers Choose FastTicket
              </Typography>
              <Typography variant="body1" sx={{ my: 2, color: "#F6F6F6" }}>
                It's zero hassle from ticket sales to scanning, everything in
                one platform. A full Control to real-time dashboard with live
                sales, entries, and revenue tracking. The speed & accuracy with
                fast scanning with no queues, no duplicate entries. Easy
                transparent revenue to instant reports, no hidden charges, 100%
                clarity totally stress free.
              </Typography>
            </Box>

            <Box
              sx={{
                width: { xs: "100%", md: "50%" },
                backgroundColor: "white",
                px: 6,

                borderRadius: "5px",
              }}
            >
              <Typography variant="h6" sx={{ my: 2 }}>
                Key Functionalities Organisers Get with FastTicket
              </Typography>
              <Box component="ul" sx={{ listStyle: "none", p: 0, mb: "20px" }}>
                {[
                  "Organisers of Functionalities Get all tickets, attendee information, and reporting in one location with FastTicket Centralised Records.",
                  "Reach your audience over WhatsApp, SMS, and email with omnichannel communication.",
                  "Access for Vendors and Staff: Control vendor and worker passes to prevent gate turmoil.",
                  "Real-time ticket sales and clear payments are made possible by smart sales tracking.",
                  "Secure Payments: Instant billing reports and several gateways.",
                  "Automated marketing: discounts, referral vouchers, and early-bird deals.",
                  " You can manage your event more efficiently and intelligently with FastTicket than just selling tickets.",
                ].map((text, index) => (
                  <Box
                    component="li"
                    key={index}
                    sx={{ display: "flex", alignItems: "flex-start", mb: 1 }}
                  >
                    <CheckRoundedIcon sx={{ color: "green", pr: 1 }} />
                    <Typography variant="body1" sx={{ color: "#121410" }}>
                      {text}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Box>

        <Grid
          container
          spacing={4}
          justifyContent="center"
          alignItems="center"
          sx={{
            my: 4,
            textAlign: "center",
            width: "100%",
            margin: "0 auto !important",
          }}
        >
          {/* Box 1 */}
          <Grid
            size={{ xs: 12, sm: 3 }}
            sm={3}
            sx={{
              paddingLeft: "0px !important",
              paddingTop: "5px !important",
              paddingBottom: "5px !important",
            }}
          >
            <img
              src={images.pageview}
              width={90}
              height={90}
              alt="Page Views"
            />
            <Typography variant="body1" sx={{ color: "#c1c1c1", mt: 1 }}>
              Page views per month
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              50,000
            </Typography>
          </Grid>

          {!isMobile && (
            <Divider
              orientation="vertical"
              flexItem
              sx={{ border: "2px dashed #c1c1c1", mx: 1 }}
            />
          )}

          {/* Box 2 */}
          <Grid
            size={{ xs: 12, sm: 3 }}
            sx={{ paddingLeft: "0px !important", paddingTop: "0px !important" }}
          >
            <img
              src={images.visitpermonth}
              width={90}
              height={90}
              alt="Visits"
            />
            <Typography variant="body1" sx={{ color: "#c1c1c1", mt: 1 }}>
              Visits per month
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              10,000
            </Typography>
          </Grid>

          {!isMobile && (
            <Divider
              orientation="vertical"
              flexItem
              sx={{ border: "2px dashed #c1c1c1", mx: 1 }}
            />
          )}

          {/* Box 3 */}
          <Grid
            size={{ xs: 12, sm: 3 }}
            sx={{ paddingLeft: "0px !important", paddingTop: "0px !important" }}
          >
            <img
              src={images.registeredusers}
              width={90}
              height={90}
              alt="Registered Users"
            />
            <Typography variant="body1" sx={{ color: "#c1c1c1", mt: 1 }}>
              Registered users
            </Typography>
            <Typography variant="body1" sx={{ fontWeight: 600 }}>
              900
            </Typography>
          </Grid>
        </Grid>

        {/* Large Title */}
        <Box sx={{ my: 4 }}>
          <Typography
            variant="h1"
            sx={{
              color: "#f5f5f5",
              textAlign: "center",
              fontWeight: 700,
              // fontSize: {
              //   xs: "40px",
              //   sm: "60px",
              //   md: "100px",
              //   lg: "120px",
              // },
              lineHeight: 1.2,
              wordBreak: "break-word",
            }}
          >
            USER STATISTICS
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
