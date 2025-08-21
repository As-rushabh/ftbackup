import React from 'react'
import { Box, Typography, Container, Link, useTheme, useMediaQuery } from "@mui/material";

export default function PrivacyPolicy() {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("xs"));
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
              PRIVACY POLICY:
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              This Privacy Policy explains how Actoscript
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              ("Actoscript/We/Our/Us") collects, stores, processes, and handles
              the personal information provided by the users ("You/Your/User")
              through their access to and use of services offered by Actoscript
              via the fastticket.live platform (which includes our website and
              mobile application).
              <br />
              <br />
              At Actoscript, we value the trust you place in us. That’s why we
              are committed to maintaining the highest standards of security for
              transactions and customer information privacy on our platform.
              Please read this policy to understand how we gather and manage
              your information.
              <br />
              <br />
              This Privacy Policy is an integral part of and should be read
              along with our Terms and Conditions (available here) and governs
              your use of the services provided through the fastticket.live
              platform. This Privacy Policy is published in compliance with the
              applicable provisions of the Information Technology Act, 2000, as
              amended, and other relevant laws in India, governing electronic
              records and privacy.
              <br />
              <br />
              Your use of the fastticket.live platform and the services provided
              under it is governed by this Privacy Policy, along with any other
              applicable policies published on the platform, including the Terms
              and Conditions. By accessing or using the fastticket.live
              platform, you consent to the collection, use, and disclosure of
              your information as described in this Privacy Policy. Actoscript
              reserves the right to modify this Privacy Policy at any time
              without prior notice. It is your responsibility to review this
              Privacy Policy periodically for updates. If you do not agree to
              any revisions, you must discontinue your use of the platform and
              services. The Privacy Policy will remain applicable to all your
              activities prior to the discontinuation.
              <br />
              <br />
              If specific terms apply to any event-related activity, those terms
              will be listed on the respective event page. In case of any
              conflict between those event-specific terms and this Privacy
              Policy, the terms of this Privacy Policy shall prevail.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Collection of Personal Information and Other Data
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              When you use the fastticket.live platform, we collect and store
              your personal information that you provide. This information is
              essential for providing a safe, efficient, and personalized
              experience, allowing us to deliver services tailored to your
              needs.
              <br />
              <br />
              You can browse the platform anonymously, but when you provide your
              personal information, you are no longer anonymous to us. We
              collect and store the information you provide, and where
              necessary, indicate mandatory and optional fields. You are free to
              choose not to provide certain information by not using particular
              services on the platform.
              <br />
              <br />
              We may automatically collect information about your usage of the
              platform, such as your IP address, browser type, the URLs you
              visited, and your interaction with our website. This data helps us
              understand user behavior and enhance the platform’s functionality.
              <br />
              <br />
              We may use "cookies" to track your behavior on the platform,
              measure the effectiveness of promotional activities, and enhance
              trust and safety. Cookies are small files placed on your device to
              improve your experience, and you can choose to decline them via
              your browser settings. However, disabling cookies may impact some
              features of the platform.
              <br />
              <br />
              If you choose to make a purchase on the platform, we may collect
              payment information, such as billing address and payment method
              details. We may also retain messages you post in our message
              boards, feedback, and correspondence.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Use of Personal Information
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              We use the personal information collected to provide services,
              resolve disputes, troubleshoot problems, promote a safe
              environment, collect payments, customize your experience, and
              communicate offers based on your preferences. We also use
              demographic data to improve our platform and offerings. We may use
              your information for targeted marketing, and you can opt-out of
              receiving promotional messages by updating your communication
              preferences.
              <br />
              <br />
              We may collect and analyze demographic and usage data to improve
              our services. Your IP address is used to diagnose server issues
              and identify trends.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Cookies
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              Cookies are small pieces of data stored on your device. We use
              cookies to remember your preferences and improve user experience.
              You can manage or decline cookies, but some features of the
              platform may not function properly if cookies are disabled.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Sharing of Personal Information
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              We may share your personal information with affiliates and event
              organizers for purposes like fraud prevention and marketing, as
              permitted by law. We may also disclose personal information in
              response to legal requests, such as subpoenas or court orders, to
              protect the rights, safety, or property of users or the public.
              <br />
              <br />
              In case of mergers or acquisitions, your personal data may be
              transferred to the acquiring company, which will continue to
              follow this Privacy Policy.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Third-Party Links
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              The platform may contain links to other websites. Actoscript is
              not responsible for the privacy practices of these websites. We
              encourage you to review their privacy policies.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Security
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              We implement strict security measures to protect your personal
              information from unauthorized access, loss, or misuse. We use
              secure servers for sensitive data transactions, and your
              information is safeguarded once it is in our possession.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Opt-Out
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              You can opt-out of receiving non-essential communications from us
              by unsubscribing via the provided link in any communication. If
              you wish to delete your account, please contact us at
              info@fastticket.live. Your account will be deleted within 5-7
              business days, and confirmation will be sent to your registered
              email.
              <br />
              <br />
              Once your account is deleted, you will be unsubscribed from our
              communications, and you will not be able to log in with the same
              email address.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Advertisements
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              We may display third-party advertisements on our platform. These
              third-party companies may use non-personally identifiable
              information to display targeted ads based on your activity on the
              platform.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Your Consent
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              By using the fastticket.live platform and providing your
              information, you consent to the collection and use of your data as
              described in this Privacy Policy.
              <br />
              <br />
              If we make changes to this Privacy Policy, we will post them here
              to keep you informed of the types of information we collect, how
              we use it, and when we may disclose it.
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Grievance Officer
            </Typography>
            <Typography variant="body1" gutterBottom sx={{ mb: 4 }}>
              In compliance with the Information Technology Act 2000, our
              Grievance Officer is:
              <br />
              <br />
              Actoscript
              <br />
              Nilkanth Business Hub, Opp. D-Mart, Causeway Road, Singanpur,
              Katargam, Surat, Gujarat, India 395004
              <br />
              Mon-Sat: 9:00 AM - 6:00 PM
              <br />
              <strong>Email: </strong> info@fastticket.live
              <br />
            </Typography>

            <Typography
              variant="h6"
              fontWeight="bold"
              gutterBottom
              sx={{ mb: 1 }}
            >
              Contact Us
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
              For any questions regarding this Privacy Policy or to exercise
              your rights, please contact us at <br></br>
              {/* <strong>Email:{" "}</strong> */}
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
