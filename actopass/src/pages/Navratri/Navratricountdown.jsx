// import { useEffect, useState } from "react";
// import { Grid, Typography, Box } from "@mui/material";

// const CountdownTimer = ({ targetDate }) => {
//   const calculateTimeLeft = () => {
//     const difference = +new Date(targetDate) - +new Date();
//     let timeLeft = {
//       days: "00",
//       hours: "00",
//       minutes: "00",
//       seconds: "00",
//     };

//     if (difference > 0) {
//       timeLeft = {
//         days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
//           2,
//           "0"
//         ),
//         hours: String(
//           Math.floor((difference / (1000 * 60 * 60)) % 24)
//         ).padStart(2, "0"),
//         minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(
//           2,
//           "0"
//         ),
//         seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
//       };
//     }

//     return timeLeft;
//   };

//   const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setTimeLeft(calculateTimeLeft());
//     }, 1000);

//     return () => clearInterval(timer); // Cleanup
//   }, []);

//   return (
//     <Grid
//       container
//       spacing={{ xs: 1.2, md: 2 }}
//       justifyContent="flex-start"
//       sx={{ marginTop: "24px !important" }}
//     >
//       {["days", "hours", "minutes", "seconds"].map((unit) => (
//         <Grid item key={unit}>
//           <Box
//             sx={{
//               textAlign: "center",
//               color: "#fff",
//               p: {
//                 xs: 1,
//                 md: 1.5,
//               },
//               minWidth: {
//                 xs: 80,
//                 md: 100,
//               },
//               // minWidth: 100,
//               background:
//                 "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
//               border: "3px solid transparent !important",
//               borderRadius: "10px !important",
//             }}
//           >
//             <Typography variant="h5" fontWeight="bold">
//               {timeLeft[unit]}
//             </Typography>

//             <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
//               {unit}
//             </Typography>
//           </Box>
//         </Grid>
//       ))}
//     </Grid>
//   );
// };

// export default CountdownTimer;

import { useEffect, useState } from "react";
import { Grid, Typography, Box } from "@mui/material";

const CountdownTimer = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {
      days: "00",
      hours: "00",
      minutes: "00",
      seconds: "00",
    };

    if (difference > 0) {
      timeLeft = {
        days: String(Math.floor(difference / (1000 * 60 * 60 * 24))).padStart(
          2,
          "0"
        ),
        hours: String(
          Math.floor((difference / (1000 * 60 * 60)) % 24)
        ).padStart(2, "0"),
        minutes: String(Math.floor((difference / 1000 / 60) % 60)).padStart(
          2,
          "0"
        ),
        seconds: String(Math.floor((difference / 1000) % 60)).padStart(2, "0"),
      };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer); // Cleanup
  }, []);

  const timeUnits = ["days", "hours", "minutes", "seconds"];

  return (
    <Grid
      container
      rowSpacing={{ xs: 1.2, md: 2 }}
      columnSpacingspacing={{ xs: 0, md: 0 }}
      justifyContent="flex-start"
      alignItems="center"
      sx={{ marginTop: "24px !important" }}
    >
      {timeUnits.map((unit, index) => (
        <Grid item key={unit} sx={{ display: "flex", alignItems: "center" }}>
          <Box
            sx={{
              textAlign: "center",
              color: "#fff",
              p: {
                xs: 1,
                md: 1.5,
              },
              minWidth: {
                xs: 80,
                md: 100,
              },
              background:
                "linear-gradient(#38105b, #481277) padding-box, linear-gradient(to right, #C499E9, #7639AC) border-box",
              border: "3px solid transparent !important",
              borderRadius: "10px !important",
            }}
          >
            <Typography variant="h5" fontWeight="bold">
              {timeLeft[unit]}
            </Typography>
            <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
              {unit}
            </Typography>
          </Box>

          {/* Render colon except after the last unit */}
          {index < timeUnits.length - 1 && (
            <Typography
              variant="h4"
              sx={{
                color: "#fff",
                mx: { xs: 0.5, md: 1 },
                fontWeight: "bold",
              }}
            >
              :
            </Typography>
          )}
        </Grid>
      ))}
    </Grid>
  );
};

export default CountdownTimer;
