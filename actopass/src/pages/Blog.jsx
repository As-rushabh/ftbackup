import {
  Grid,
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Skeleton,
  Box,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useEffect, useState, useRef, useCallback } from "react";
import { useGetblogQuery } from "../Redux/Apislice/Blog";
import { generateSlugFromBlog } from "../utils/generateSlug";

export default function Blog() {
  const [page, setPage] = useState(1);
  const [allBlogs, setAllBlogs] = useState([]);
  const [isEnd, setIsEnd] = useState(false);
  const limit = 10;

  const {
    data: blogs = [],
    isLoading,
    isFetching,
    isError,
  } = useGetblogQuery({ page, limit });

  const observerRef = useRef();

  // Append new blogs to allBlogs
  useEffect(() => {
    if (blogs.length < limit) setIsEnd(true);
    setAllBlogs((prev) => [...prev, ...blogs]);
  }, [blogs]);

  // Intersection Observer to load next page
  const lastBlogRef = useCallback(
    (node) => {
      if (isFetching || isEnd) return;
      if (observerRef.current) observerRef.current.disconnect();
      observerRef.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      });
      if (node) observerRef.current.observe(node);
    },
    [isFetching, isEnd]
  );

  if (isError)
    return <Container sx={{ mt: 4 }}>Failed to load blogs</Container>;

  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Container sx={{ mb: 5, mt: 4 }}>
      <Typography
        variant={isXs ? "h6" : "h5"}
        fontWeight="bold"
        mb={2}
        textAlign="left"
      >
        Latest from Our Blog
      </Typography>

      <Grid container spacing={4}>
        {allBlogs.map((blog, index) => (
          <Grid
            key={blog.BlogMasterid}
            size={{ xs: 12, sm: 6, md: 4 }}
            ref={index === allBlogs.length - 1 ? lastBlogRef : null}
          >
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: 3,
                height: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                cursor: "pointer",
              }}
            >
              <CardMedia
                component="img"
                image={blog.BlogImage}
                alt={blog.BlogName}
                sx={{
                  objectFit: "fill",
                  height: 200,
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />

              <CardContent>
                <Typography
                  variant="h6"
                  sx={{
                    mt: 0.5,
                    mb: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                  gutterBottom
                >
                  {blog.BlogName}
                </Typography>
              </CardContent>
              <Button
                size="small"
                sx={{
                  ml: 2,
                  mb: 2,
                  mt: 0,
                  textTransform: "none",
                  alignSelf: "flex-start",
                  borderRadius: "6px",
                }}
                variant="outlined"
                component={RouterLink}
                to={`/blog/${generateSlugFromBlog(blog)}`}
              >
                Read More
              </Button>
            </Card>
          </Grid>
        ))}

        {/* Show skeletons while loading more */}
        {isFetching &&
          [...Array(limit)].map((_, i) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={`skeleton-${i}`}>
              <Card
                sx={{
                  borderRadius: 3,
                  boxShadow: 2,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Skeleton variant="rectangular" height={200} />
                <CardContent>
                  <Skeleton variant="text" width="80%" />
                  <Skeleton variant="text" width="40%" />
                </CardContent>
                <Box sx={{ p: 2 }}>
                  <Skeleton variant="rounded" width={100} height={36} />
                </Box>
              </Card>
            </Grid>
          ))}
      </Grid>
    </Container>
  );
}
