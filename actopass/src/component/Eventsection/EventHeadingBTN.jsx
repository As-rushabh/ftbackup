import React from "react";
import {
  Box,
  Typography,
  Button,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setCity } from "../../Redux/Slice/citySlice";
export default function EventHeadingBTN({
  text1,
  text2,
  text3,
  text4,
  text5,
  text6,
  text7,
  text8,
  text9,
  cityName,
}) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleClick = () => {
    dispatch(setCity(cityName.toLowerCase()));
    navigate(`/explore?city=${cityName}`);
  };

  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <>
      <Box
        sx={{
          textAlign: "left",
          mt: { xs: 3, md: 8 },
          mb: { xs: 2, md: 2 },
        
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
        }}
      >
        <Box>
          {/* Subheading */}
          <Typography
            variant={isXs ? "body2" : "body1"}
            sx={{
              fontWeight: 400,
              color: "#333",
             
            }}
          >
          
            {text1}
            {text3}
            {text7}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 18 17"
              fill="none"
            >
              <path
                d="M8.90153 0L9.63724 2.24464C10.4509 4.72725 12.3915 6.67444 14.8656 7.49092L17.1026 8.22914L14.8656 8.96736C12.3915 9.78384 10.4509 11.731 9.63724 14.2136L8.90153 16.4583L8.16583 14.2136C7.35213 11.731 5.41158 9.78384 2.93743 8.96736L0.700439 8.22914L2.93743 7.49092C5.41158 6.67444 7.35213 4.72725 8.16583 2.24464L8.90153 0Z"
                fill="url(#paint0_linear_43_908)"
              ></path>
              <defs>
                <linearGradient
                  id="paint0_linear_43_908"
                  x1="14.5286"
                  y1="-5.06863"
                  x2="0.724451"
                  y2="-3.7701"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#FFB6E9"></stop>
                  <stop offset="0.16" stopColor="#FA2FBD"></stop>
                  <stop offset="1" stopColor="#7C34C5"></stop>
                </linearGradient>
              </defs>
            </svg>
          </Typography>

          {/* Main heading */}
          <Typography
            variant={isXs ? "h6" : "h5"}
        
            sx={{
              fontWeight: 700,
            
              mt: { xs: 0, md: 1 },
              display: "flex",
              justifyContent: "left",
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            <span style={{ position: "relative", zIndex: 1 }}>
             
              {text2}
              {text4}
              {text8}
            </span>      
          </Typography>
        </Box>

        <Button
          variant="body1"
          endIcon={
            <ArrowForwardIosIcon
              sx={{ fontSize: "14px !important", color: "#696969" }}
            />
          }
          sx={{
            padding: "0px",
            color: "#696969",
            textTransform: "none",
            fontWeight: 500,
      
            "&:hover": {
              textDecoration: "underline",
              backgroundColor: "transparent",
            },
          }}
          onClick={handleClick}
        >
          Show All
        </Button>
      </Box>
    </>
  );
}
