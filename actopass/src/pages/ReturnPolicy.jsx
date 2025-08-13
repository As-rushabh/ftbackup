import React from 'react'
import { Box, Typography, Container, Link } from "@mui/material";

export default function 
() {
  return (
    <div>
      <Container maxWidth="lg">
        <Box sx={{ py: 2, borderTop: "1px solid #e7e7e7ff" }}>
          {/* Welcome Section */}
          <Box sx={{ maxWidth: 1200, mb: 6 }}>
            <Typography
              variant="h5"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 3, textDecoration: "underline" }}
            >
              RETURN POLICY:
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Refund Policy
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              If you have made a payment but did not receive an email or SMS
              confirmation, it is possible that the transaction failed. Once we
              confirm that the order has failed, we will process your refund
              automatically. While we aim to process refunds within 3-5 business
              days, it may take up to 7-10 working days (or longer in some
              cases) for your financial institution to credit the amount back to
              your account.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Event Cancellation:
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              If an event is cancelled and you purchased the pass through
              FastTicket using our payment gateway, FastTicket will initiate a
              refund, subject to certain conditions.
              <br />
              Third-Party Purchases:
              <br />
              If you purchased a ticket through a third party (e.g., event
              organizer team members), FastTicket is not liable for refunds.
              <br />
              Individual Cancellation Requests:
              <br />
              For cancellations initiated by users due to personal reasons,
              FastTicket is not liable for refunds. Users must contact the event
              organizer directly for such requests..
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Refund Requests:
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              Once tickets are booked for any event, users cannot request
              refunds or cancellations through FastTicket. Refund requests must
              be directed to the event organizer and their team.
              <br />
              Event Postponement:
              <br />
              If an event is postponed or rescheduled, FastTicket will initiate
              a refund process for tickets purchased through the FastTicket
              platform. trends.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Important Notes:
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 4 }}
            >
              <ol style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}>
                <li>
                  {" "}
                  Refunds are applicable only for tickets purchased directly
                  through FastTicket.{" "}
                </li>
                <li>
                  FastTicket reserves the right to decline refund requests for
                  tickets purchased outside the platform. Any decisions made by
                  the event organizer and FastTicket management regarding
                  refunds will be final and binding.
                </li>
                <li>
                  Once an event has commenced or concluded, ticket refunds will
                  no longer be processed.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Fraudulent Tickets:
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 4 }}
            >
              If you discover that you have been issued fake or unauthorized
              tickets, you may have fallen victim to fraud. In such cases:
              <ol style={{ listStyleType: "disc", paddingLeft: "1.5rem" }}>
                <li>
                  FastTicket bears no responsibility or liability for fraudulent
                  activities committed by unauthorized third parties.
                </li>
                <li>
                  We recommend filing a police complaint or First Information
                  Report (FIR) at your nearest police station to address the
                  fraud.
                </li>
              </ol>
              Refund Timeline Exceptions:
              <br />
              In certain cases, refund processing times may vary due to:
              <ol style={{ listStyleType: "disc", paddingLeft: "1.5rem" }}>
                <li>Bank holidays</li>
                <li>Payment gateway processing delays</li>
                <li>Technical issues beyond our control</li>
              </ol>
              For any questions or concerns about refunds, please contact our
              support team
            </Typography>
          </Box>
        </Box>
      </Container>
    </div>
  );
}
