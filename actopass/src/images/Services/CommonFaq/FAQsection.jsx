import React from 'react';
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  Divider,
  useMediaQuery,
  Container,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useTheme } from '@mui/material/styles';

const FAQsection = ({ faqs }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery('(max-width:1024px)');

  const accordionSummaryStyles = {
    '&.Mui-expanded': {
      backgroundColor: '#8466f1',
      color: '#fff',
      borderRadius: '6px',
    },
  };

  const leftCount = Math.ceil(faqs.length / 2);
  const leftFaqs = faqs.slice(0, leftCount);
  const rightFaqs = faqs.slice(leftCount);
  const mergedFaqs = [...leftFaqs, ...rightFaqs];

  return (
    <>
    <Container maxWidth="lg">
    <Box sx={{ py: 5 }}>
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        FAQs
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        Lorem Ipsum has been the industry's…...
      </Typography>

      <Box
        sx={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          gap: 4,
        }}
      >
        {isMobile ? (
          <Box sx={{ flex: 1 }}>
            {mergedFaqs.map((faq, index) => (
              <Accordion key={index} defaultExpanded={index === 0}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={accordionSummaryStyles}>
                  <Typography fontWeight="medium">{faq.question}</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body2" color="text.secondary">
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        ) : (
          <>
            <Box sx={{ flex: 1 }}>
              {leftFaqs.map((faq, index) => (
                <Accordion key={index} defaultExpanded={index === 0}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={accordionSummaryStyles}>
                    <Typography fontWeight="medium">{faq.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>

            <Divider orientation="vertical" flexItem />

            <Box sx={{ flex: 1 }}>
              {rightFaqs.map((faq, index) => (
                <Accordion key={index + leftCount}>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={accordionSummaryStyles}>
                    <Typography fontWeight="medium">{faq.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant="body2" color="text.secondary">
                      {faq.answer}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </>
        )}
      </Box>
    </Box>
    </Container>
    </>
  );
};

export default FAQsection;
