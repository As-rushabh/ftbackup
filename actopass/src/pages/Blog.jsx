import {
  Grid,
  Container,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
const blogs = [
  {
    id: "how-to-sell-more-tickets",
    title: "How to Sell More Event Tickets Online",
    image:
      "https://www.fastticket.live/cdn/shop/articles/Blog2_720x.png?v=1740473786",
    date: "April 8, 2025",
    excerpt:
      "Discover top strategies to boost your event ticket sales with digital marketing and platform optimization.",
    content: `Full blog content here...`,
  },
  {
    id: "top-5-event-promotion-hacks",
    title: "Top 5 Event Promotion Hacks",
    image:
      "https://www.fastticket.live/cdn/shop/articles/Blog_7a49ef5c-b0a9-47e5-95ff-a712abb2ceb9_720x.png?v=1739860719",
    date: "April 3, 2025",
    excerpt:
      "Learn the best hacks to reach more attendees and sell out your events in record time.",
    content: `Full blog content here...`,
  },
  {
    id: "top-3-event-promotion-hacks",
    title: "Creating the Perfect Event Experience",
    image:
      "https://www.fastticket.live/cdn/shop/articles/01_720x.png?v=1735729643",
    date: "March 27, 2025",
    excerpt:
      "From ticketing to on-ground planning, here's how to create an unforgettable event.",
    content: `Full blog content here...`,
  },
  {
    id: "top-9-event-promotion-hacks",
    title: "Choosing the Right Venue for Your Event",
    image:
      "https://www.fastticket.live/cdn/shop/articles/Blog_1_720x.png?v=1735113542",
    date: "March 20, 2025",
    excerpt:
      "A step-by-step guide on how to pick the perfect event venue that suits your audience and goals.",
    content: `Full blog content here...`,
  },
];

export default function Blog() {
  return (  
    <Container sx={{ mb: 5, mt: 3 }}>
      <Typography variant="h5" fontWeight="bold" mb={2} textAlign="left">
        Latest from Our Blog
      </Typography>
      <Grid container spacing={4}>
        {blogs.map((blog) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={blog.id}>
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
                height="200"
                image={blog.image}
                alt={blog.title}
                sx={{
                  objectFit: "contain",
                  height: "max-content",
                  // objectFit: "cover",
                  transition: "transform 0.3s ease-in-out",
                  "&:hover": {
                    transform: "scale(1.05)",
                  },
                }}
              />

              <CardContent>
                <Typography variant="overline" color="text.secondary">
                  {blog.date}
                </Typography>
                <Typography variant="h6" sx={{ mt: 0.5, mb: 0, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",  }} gutterBottom>
                  {blog.title}
                </Typography>
                {/* <Typography variant="body2" color="text.secondary">
                  {blog.excerpt.length > 100
                    ? `${blog.excerpt.slice(0, 100)}...`
                    : blog.excerpt}
                </Typography> */}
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
                to={`/blog/${blog.id}`}
              >
                Read More
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
