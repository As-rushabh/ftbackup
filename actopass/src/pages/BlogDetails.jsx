import React from "react";
import {
  Container,
  Typography,
  Box,
  CardMedia,
  useTheme,
  Skeleton,
  Button,
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useGetblogQuery } from "../Redux/Apislice/Blog";
import DOMPurify from "dompurify";

export default function BlogDetails() {
  const { slug } = useParams();
  const theme = useTheme();
  const navigate = useNavigate();

  const {
    data: blogs = [],
    isLoading,
    isError,
  } = useGetblogQuery({
    page: 1,
    limit: 100,
  });

  const generateSlug = (title) =>
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const blog = blogs.find((b) => generateSlug(b.BlogName) === slug);

  if (isError || (!isLoading && !blog)) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography variant="h6">Blog not found.</Typography>
        <Button onClick={() => navigate("/blog")}>Back to Blogs</Button>
      </Container>
    );
  }

  return (
    <Box>
      {/* Hero Image */}
      <Container maxWidth="lg" sx={{ py: 0 }}>
        <Box
          sx={{
            position: "relative",
            height: { xs: 240, sm: 360, md: 500 },
            width: "100%",
            overflow: "hidden",
            mt: 1,
          }}
        >
          {isLoading ? (
            <Skeleton variant="rectangular" height="100%" width="100%" />
          ) : (
            <CardMedia
              component="img"
              image={blog.BlogImage}
              alt={blog.BlogName}
              sx={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
                borderRadius: "10px",
                filter: "brightness(0.3)",
              }}
            />
          )}

          {!isLoading && (
            <Box
              sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                color: "#fff",
                px: 2,
              }}
            >
              <Box>
                <Typography
                  variant="h3"
                  fontWeight={700}
                  sx={{
                    textShadow: "0px 2px 6px rgba(0,0,0,0.6)",
                    fontSize: { xs: "1.75rem", md: "2.5rem" },
                    maxWidth: "900px",
                  }}
                >
                  {blog.BlogName}
                </Typography>
              </Box>
            </Box>
          )}
        </Box>
      </Container>

      {/* Content */}
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Back Button */}
        {/* <Button
          variant="outlined"
          color="text"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate("/blog")}
          sx={{
            mb: 4,
            borderRadius: 2,
            textTransform: "none",
            fontWeight: 500,
          }}
        >
          Back to Blogs
        </Button> */}

        <Box
          sx={{
            borderRadius: 3,
            bgcolor: theme.palette.background.paper,
          }}
        >
          {isLoading ? (
            <Box sx={{ px: 2 }}>
              <Skeleton variant="text" height={50} width="80%" sx={{ my: 2 }} />
              <Skeleton variant="text" height={30} width="100%" />
              <Skeleton variant="text" height={30} width="100%" />
              <Skeleton variant="text" height={30} width="100%" />
              <Skeleton variant="text" height={30} width="90%" />
              <Skeleton variant="text" height={30} width="95%" />
              <Skeleton variant="text" height={30} width="80%" />
            </Box>
          ) : (
            <Box
              sx={{
                color: theme.palette.text.primary,
                typography: "body1",
                lineHeight: 1.9,
                fontSize: "1.05rem",
              }}
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(blog.BlogDescription),
              }}
            />
          )}
        </Box>
      </Container>
    </Box>
  );
}
