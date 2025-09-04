import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { images } from "../image";

export default function PolarPoint() {
  return (
    <div>
      <Box
        sx={{
          textAlign: "center",
          py: 2,
          px: 2,
        }}
      >
        {/* Subheading */}
        <Typography
          variant="subtitle1"
          sx={{ color: "#888888", fontWeight: 400 }}
        >
          All-in-One Solutions for Your Event Success
        </Typography>

        {/* Main Heading */}
        <Typography variant="h4" sx={{ fontWeight: 700, mt: 1 }}>
          Delivered in a{" "}
          <span style={{ fontWeight: 900 }}>Seamless 360° Experience.</span>
        </Typography>

        {/* Button */}
        <Button
          variant="contained"
          size="large"
          sx={{
            mt: 4,
            bgcolor: "#000",
            color: "#fff",
            fontWeight: "bold",
            px: 5,
            py: 1.5,
            textTransform: "none",
            borderRadius: 1,
            boxShadow: "7px 7px 0px #aaa",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "#111",
              boxShadow: "5px 5px 0px #888",
            },
          }}
        >
          Get Started
        </Button>
      </Box>
      <section className="assection">
        <div className="as_360body">
          <div className="circle-container">
            <div className="circle">
              <div className="triangle"></div>
            </div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="center-logo">
              <img
                src={images.logoicon}
                alt="Center Logo"
                width="120" 
                height="70" 
                style={{
                  maxWidth: "120px",
                  maxHeight: "70px",
                  height: "auto",
                  width: "auto",
                }}
                loading="lazy"
              />
            </div>
          </div>

          <div>
            <div className="asbuss_need google_posin">
              <h3>Google Ads</h3>
            </div>
            <div className="asbuss_need newslett_posin">
              <h3>
                Email
                <br />
                Newsletter
              </h3>
            </div>
            <div className="asbuss_need smm_posin">
              <h3>SMM</h3>
            </div>
            <div className="asbuss_need insta_posin">
              <h3>Insta, FB Ads</h3>
            </div>
            <div className="asbuss_need refer_posin">
              <h3>Refer & Share</h3>
            </div>
            <div className="asbuss_need acton_posin">
              <h3>Actocoin</h3>
            </div>
            <div className="asbuss_need specil_posin">
              <h3>Special Bank Offer</h3>
            </div>
            <div className="asbuss_need unlock_posin">
              <h3>
                Unlock Premium
                <br />
                Marketing
              </h3>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


