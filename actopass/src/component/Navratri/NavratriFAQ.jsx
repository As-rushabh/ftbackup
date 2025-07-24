// // src/components/FAQSection.jsx
// import React, { useState } from "react";
// import {
//   Accordion,
//   AccordionSummary,
//   AccordionDetails,
//   Typography,
//   Box,
//   useTheme,
//   useMediaQuery,
// } from "@mui/material";
// import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

// const FAQSection = ({ faqs = [], title = "", subtitle = "" }) => {
//   const [expanded, setExpanded] = useState(false);

//   const handleChange = (panel) => (_, isExpanded) =>
//         setExpanded(isExpanded ? panel : false);

//       const theme = useTheme();
//       const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

//   return (
//     <Box sx={{ maxWidth: 800, margin: "auto", p: 2 }}>
//       {title && (
//         <Typography
//           variant={isMobile ? "h5" : "h4"}
//           textAlign="center"
//           gutterBottom
//           sx={{ fontFamily: "baltster !important", color: "#fff", }}
//         >
//           {title}
//         </Typography>
//       )}
//       {subtitle && (
//               <Typography variant="subtitle1" textAlign="center" mb={3} sx={{ color: "#fff" }}>
//           {subtitle}
//         </Typography>
//       )}

//       {faqs.map((faq, index) => (
//         <Accordion
//           key={index}
//           expanded={expanded === `panel${index}`}
//           onChange={handleChange(`panel${index}`)}
//           square
//           sx={{
//             background:
//               "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
//             border: "2px solid transparent !important",
//             borderRadius: "10px !important",
//             color: "#fff",
//             "&:before": {
//               display: "none", // removes default divider line
//             },
//             boxShadow: "none",
//             borderBottom: "1px solid #ddd",
//             mb: 2,
//           }}
//         >
//           <AccordionSummary
//             expandIcon={
//               <ExpandMoreIcon
//                 sx={{
//                   transform:
//                     expanded === `panel${index}`
//                       ? "rotate(360deg)"
//                       : "rotate(0deg)",
//                   transition: "transform 0.3s ease",
//                   color: "white",
//                 }}
//               />
//             }
//           >
//             <Typography fontWeight="bold">{faq.question}</Typography>
//           </AccordionSummary>
//           <AccordionDetails>
//             <Typography>{faq.answer}</Typography>
//           </AccordionDetails>
//         </Accordion>
//       ))}
//     </Box>
//   );
// };

// export default FAQSection;

import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const FAQSection = ({
  faqs = [],
  title = "",
  subtitle = "",
  backgroundImage,
}) => {
  const [expanded, setExpanded] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleChange = (panel) => (_, isExpanded) =>
    setExpanded(isExpanded ? panel : false);

  return (
    <Box
      sx={{
        width: "100%",
        pt: {
          xs: 3,
          md: 10,
        },
        pb: {
          xs: 3,
          md: 10,
        },

        backgroundImage: backgroundImage ? `url(${backgroundImage})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <Box sx={{ maxWidth: 800, margin: "auto", p: 2 }}>
        {title && (
          <Typography
            variant={isMobile ? "h5" : "h4"}
            textAlign="center"
            gutterBottom
            sx={{
              fontFamily: "baltster !important",
              color: "#fff",
            }}
          >
            {title}
          </Typography>
        )}
        {subtitle && (
          <Typography
            variant="subtitle1"
            textAlign="center"
            mb={3}
            sx={{ color: "#fff" }}
          >
            {subtitle}
          </Typography>
        )}

        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            expanded={expanded === `panel${index}`}
            onChange={handleChange(`panel${index}`)}
            square
            sx={{
              background:
                "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
              border: "2px solid transparent !important",
              borderRadius: "10px !important",
              color: "#fff",
              "&:before": {
                display: "none",
              },
              boxShadow: "none",
              borderBottom: "1px solid #ddd",
              mb: 2,
            }}
          >
            <AccordionSummary
              expandIcon={
                <ExpandMoreIcon
                  sx={{
                    transform:
                      expanded === `panel${index}`
                        ? "rotate(360deg)"
                        : "rotate(0deg)",
                    transition: "transform 0.3s ease",
                    color: "white",
                  }}
                />
              }
            >
              <Typography fontWeight="bold">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography>{faq.answer}</Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};

export default FAQSection;
