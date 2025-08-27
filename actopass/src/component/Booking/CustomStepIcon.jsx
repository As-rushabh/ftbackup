import { Box, useTheme } from "@mui/material";
import { motion } from "framer-motion";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";

const iconsMap = {
  1: <LocationOnIcon />,
  2: <CalendarTodayIcon />,
  3: <ConfirmationNumberIcon />,
};

const MotionBox = motion.create(Box);

const CustomStepIcon = (props) => {
  const { active, completed, icon } = props;
  const theme = useTheme();
  const isHighlighted = active || completed;

  return (
    <MotionBox
      animate={{
        scale: isHighlighted ? 1 : 0.95,
        opacity: isHighlighted ? 1 : 0.6,
      }}
      transition={{
        duration: isHighlighted ? 0.3 : 0,
        ease: "easeOut",
      }}
      sx={{
        width: 40,
        height: 40,
        borderRadius: "50%",
        background: isHighlighted
          ? theme.palette.primary.main
          : theme.palette.grey[300],
        color: isHighlighted
          ? theme.palette.primary.contrastText
          : theme.palette.text.secondary,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: "bold",
        fontSize: 20,
        boxShadow: active
          ? "0 0 10px rgba(0, 0, 0, 0.15)"
          : "0 0 6px rgba(0, 0, 0, 0.06)",
      }}
    >
      {iconsMap[icon]}
    </MotionBox>
  );
};

export default CustomStepIcon;
