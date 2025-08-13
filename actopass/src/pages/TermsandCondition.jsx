import React from 'react'
import { Box, Typography, Container, Link } from "@mui/material";
import { Padding } from '@mui/icons-material';

export default function TermsandCondition() {
  return (
    <div>
      {/* Welcome!! */}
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
              TERMS OF SERVICE:
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Terms and Conditions
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 3 }}>
              This Terms and Conditions document ("T&C") governs your
              ("User/You/Your") access to and use of fastticket.live (including
              its website, mobile applications, and any other platforms owned or
              controlled by Actoscript) and the services offered therein. By
              accessing or using fastticket.live, you agree to be bound by these
              T&C and any other policies referenced herein, including the
              Privacy Policy. If you do not agree with any part of these terms,
              you must immediately cease using the platform.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Ownership and Platform Use
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              The fastticket.live is owned and operated by Actoscript, a company
              incorporated under the Indian laws, with its registered office at
              Nilkant Business Hub, Beside D-Mart, Causeway Road, Singanpur,
              Katargam, Surat, Gujarat, India 395004. Our platform serves as a
              dynamic marketplace, helping you discover and purchase the best in
              events, travel, and food within your city. We are committed to
              curating exceptional experiences that are worth your time and
              money—offering you opportunities to try something new and
              exciting.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              For Event Organizers
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              At fastticket.live, our cutting-edge technology, powerful
              marketing strategies, and dedicated customer support are designed
              to do more than just help you sell tickets. We’re here to help you
              foster a vibrant community of fans who genuinely resonate with
              your events. Experience the difference with FastTicket—discover,
              connect, and elevate every moment! All rights to the platform,
              including its content, trademarks, and design, are either owned by
              Actoscript or appropriately licensed. Users may access and use the
              platform only for personal and non-commercial purposes.
              Unauthorized reproduction, distribution, or modification of the
              content is strictly prohibited.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              User Responsibilities
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 4 }}
            >
              <ol style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}>
                <li>
                  <strong>Eligibility:</strong> By using the platform, you
                  confirm that you are at least 15 years old or have the consent
                  of a legal guardian.
                </li>
                <li>
                  <strong>Account Security:</strong> You are responsible for
                  maintaining the confidentiality of your account credentials
                  and for all activities that occur under your account. Notify
                  us immediately of any unauthorized use.
                </li>
                <li>
                  <strong>Accuracy of Information:</strong> All information
                  provided by you on the platform must be accurate, complete,
                  and up-to-date.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Services Offered
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              Actoscript enables you to discover, purchase, and enjoy the best
              in events, travel, and food in your city. Serving as a bridge
              between you and third-party organizers or vendors, our platform
              connects you to unique experiences. Please note, we do not assume
              liability for any issues that may arise from third-party services.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Ticket Purchases and Event Policies
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 4 }}
            >
              <ol style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}>
                <li>
                  <strong>Event Information:</strong> Event details such as
                  date, venue, and pricing are provided by third-party
                  organizers.
                </li>
                <li>
                  <strong>Cancellations and Refunds:</strong>
                  <ol style={{ listStyleType: "disc", paddingLeft: "1.5rem" }}>
                    <li>
                      Tickets are non-refundable unless otherwise specified in
                      the event-specific terms.
                    </li>
                    <li>
                      If an event is canceled, refunds (if applicable) will be
                      processed by the event organizer in accordance with their
                      policies. Actoscript is not liable for delays or disputes.
                    </li>
                    <li>
                      {" "}
                      For tickets with cancellation protection, users are
                      entitled to refunds as per the conditions outlined in the
                      cancellation policy.
                    </li>
                  </ol>
                </li>
                <li>
                  <strong>Transfer and Resale:</strong> Tickets are
                  non-transferable unless expressly permitted. Unauthorized
                  resale may result in ticket invalidation and legal action.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Pricing and Payment
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 4 }}
              component="div"
            >
              <ol style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}>
                <li>
                  <strong>Payment Methods:</strong> We accept payments via
                  credit/debit cards, UPI, digital wallets.
                </li>
                <li>
                  <strong>Pricing:</strong> Prices are determined by event
                  organizers/vendors. We do not guarantee the availability of
                  specific prices or offers.
                </li>
                <li>
                  <strong>Security:</strong> Payment transactions are processed
                  through secure gateways. We do not store payment information.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Delivery of Tickets and Products
            </Typography>
            <Typography
              variant="body1"
              component="div"
              gutterBottom
              sx={{ mb: 4 }}
            >
              <ol style={{ listStyleType: "decimal", paddingLeft: "1.5rem" }}>
                <li>
                  <strong>Digital Tickets:</strong> You will receive a
                  confirmation via email/SMS. Entry to events may require
                  presenting the digital ticket or a printed version.
                </li>
              </ol>
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Copyright and Trademarks
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              All content on the platform, including text, graphics, logos, and
              code, is protected by copyright laws. Trademarks used on the
              platform are the property of Actoscript or respective licensors.
              Unauthorized use of trademarks or content is prohibited.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Limitation of Liability
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              Actoscript provides the platform on an "as-is" basis and does not
              guarantee uninterrupted service. We are not liable for: 1.Errors
              or inaccuracies in event or product information. 2.Failures,
              delays, or disruptions beyond our control. 3.Losses or damages
              arising from unauthorized use of your account.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Modification of Terms
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              Actoscript reserves the right to modify these T&C at any time.
              Changes will be effective upon posting to the platform. Continued
              use of the platform constitutes acceptance of the updated terms.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Dispute Resolution
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              All disputes arising from or related to these Terms and Conditions
              shall fall under the exclusive jurisdiction of the courts
              governing the area of your residence.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Contact Us
            </Typography>
            <Typography
              variant="body1"
              gutterBottom
              sx={{ mb: 4, color: "black" }}
            >
              For any queries or support, please reach out to us at: <br></br>
              <strong>Email: </strong>
              <Link
                href="mailto:info@fastticket.live"
                underline="hover"
                sx={{ color: "black" }}
              >
                info@fastticket.live
              </Link>
            </Typography>
          </Box>
        </Box>
      </Container>
    </div>
  );
}
