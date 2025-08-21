import React from 'react'
import { Box, Typography, Container, Link, useTheme, useMediaQuery } from "@mui/material";

export default function OrganisersTerms() {
    const theme = useTheme();
    const isXs = useMediaQuery(theme.breakpoints.down("xs"));

  return (
    <div>
      <Container maxWidth="lg">
        <Box sx={{ py: 2, borderTop: "1px solid #e7e7e7ff" }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200, mb: 6 }}>
            <Typography
              variant={isXs ? "h6" : "h5"}
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 3, textDecoration: "underline" }}
            >
              ORGANISERS TERMS:
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 3 }}
            >
              FastTicket Merchant Terms & Conditions
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              1. Introduction
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 3 }}>
              Welcome to FastTicket Merchant Services! These terms and
              conditions govern your use of the FastTicket platform as a
              merchant. By accessing or utilizing our platform, you agree to
              comply with these terms.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              2. Merchant Responsibilities
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 3 }}
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - Merchants must create and maintain an account on FastTicket
                  with accurate and updated information.
                </li>
                <li>
                  - All information provided will be managed in accordance with
                  our Privacy Policy.
                </li>
                <li>
                  - By sharing your details with FastTicket, you consent to
                  their internal use for platform-related operations.
                </li>
                <li>
                  - Merchants are solely responsible for using FastTicket
                  software and services to manage and host their events
                  effectively.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              3. Event Hosting
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 3 }}
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - Merchants must provide authentic, complete, and accurate
                  details for each event hosted on FastTicket.
                </li>
                <li>
                  - Any updates to event details, pricing, or features after
                  publication are the sole responsibility of the merchant.
                  FastTicket will provide support within agreed-upon guidelines.
                </li>
                <li>
                  - Merchants have full control over ticket pricing and offers.
                  FastTicket will not be liable for any discounts or promotions
                  set by merchants.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              4. Promotion and Sales
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 3 }}
              component="div"
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - FastTicket may promote events hosted on its platform, with
                  featured promotion subject to special charges or
                  performance-based criteria.
                </li>
                <li>
                  - Merchants are responsible for managing their ticket sales
                  through online or manual channels. While FastTicket provides
                  support, data management and sales records are the merchant's
                  responsibility.
                </li>
                <li>
                  - Merchants must restrict access to their FastTicket merchant
                  account to authorized personnel only.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              5. Financial Transactions
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 3 }}
              component="div"
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - FastTicket charges convenience fees, including internet
                  handling charges, as per the pricing plans.
                </li>
                <li>
                  - Additional services or products listed on FastTicket can be
                  purchased as required.
                </li>
                <li>
                  - All charges and services are subject to applicable
                  government taxes.
                </li>
                <li>
                  - FastTicket deducts convenience fees, GST, and other
                  applicable charges directly from ticketing revenue. Any
                  additional GST or TDS charges are the merchant's
                  responsibility.
                </li>
                <li>
                  - Payments for FastTicket services are non-refundable.
                  FastTicket reserves the right to deduct pending dues from
                  future ticketing revenues.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              7. Intellectual Property
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 3 }}
              component="div"
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - FastTicket’s software and credentials are exclusively
                  reserved for event hosting and ticketing. Unauthorized
                  sharing, copying, or distribution is prohibited.
                </li>
                <li>
                  - Merchants may use FastTicket branding, including its logo,
                  for event promotion with prior written approval from
                  FastTicket.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              8. Termination and Refunds
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 3 }}
              component="div"
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - FastTicket reserves the right to suspend or terminate a
                  merchant's account in case of a violation of these terms and
                  conditions.
                </li>
                <li>
                  - Merchants are responsible for issuing refunds in the event
                  of cancellations or postponements. FastTicket will not be
                  liable for such refunds.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              9. Updates to Terms and Conditions
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 3 }}
              component="div"
            >
              <ol style={{ listStyleType: "none", paddingLeft: 0 }}>
                <li>
                  - FastTicket may update these terms and conditions at any
                  time. Merchants are encouraged to review them periodically.
                </li>
                <li>
                  - We value merchant feedback and welcome suggestions for
                  improving these terms.
                  <br />
                  By using FastTicket, you agree to abide by these terms and
                  conditions. For any inquiries or assistance, please contact us
                  at <br />
                  <strong>Email: </strong>
                  <Link
                    href="mailto:info@fastticket.live"
                    underline="hover"
                    sx={{ color: "black" }}
                  >
                    info@fastticket.live
                  </Link>
                </li>
              </ol>
            </Typography>
          </Box>
        </Box>
      </Container>
    </div>
  );
}
