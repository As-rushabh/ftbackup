// // src/components/FancyHeading.jsx
// import { Box, Typography } from '@mui/material';
// import { styled } from '@mui/system';
// import { images } from '../image';

// // const HeadingWrapper = styled(Box)(({ theme }) => ({
// //   textAlign: 'center',
// //   position: 'relative',
// // //   padding: theme.spacing(4, 2),
// // }));

// const HeadingWrapper = styled(Box, {
//   shouldForwardProp: (prop) => prop !== 'textAlignProp',
// })(({ theme, textAlignProp }) => ({
//   textAlign: textAlignProp || 'center',
//   position: 'relative',
// }));


// const SubText = styled(Typography, {
//   shouldForwardProp: (prop) => prop !== 'hasText',
// })(({ hasText }) => ({
//   fontWeight: 'bold',
//   fontSize: '22px',
//   color: '#a1a1a1',
//   position: 'relative',
//   display: 'inline-block',
//   ...(hasText && {
//     '::after': {
//       content: '""',
//       backgroundImage: `url(${images.sparkleicon})`,
//       backgroundSize: 'contain',
//       backgroundRepeat: 'no-repeat',
//       position: 'absolute',
//       right: '-20px',
//       top: '0px',
//       width: '20px',
//       height: '20px',
//     },
//   }),
// }));

// const Title = styled(Typography, {
//   shouldForwardProp: (prop) => prop !== 'hasText',
// })(({ hasText }) => ({
//   fontWeight: 'bold',
//   fontSize: '28px',
//   position: 'relative',
//   display: 'inline-block',
//   ...(hasText && {
//     '::before': {
//       content: '""',
//       backgroundImage: `url(${images.linevectoricon})`,
//       backgroundSize: 'contain',
//       backgroundRepeat: 'no-repeat',
//       position: 'absolute',
//       left: '-20px',
//       top: '-5px',
//       width: '20px',
//       height: '20px',
//     },
//     '::after': {
//       content: '""',
//       backgroundImage: `url(${images.roundsparkleicon})`,
//       backgroundSize: 'contain',
//       backgroundRepeat: 'no-repeat',
//       position: 'absolute',
//       right: '-10px',
//       top: '-4px',
//       width: '85px',
//       height: '35px',
//     },
//   }),
// }));

// const FancyHeading = ({ subtitle, title, textAlign = 'center' }) => {
//   return (
//     <HeadingWrapper textAlignProp={textAlign}>
//       {subtitle && <SubText variant="subtitle1" hasText={!!subtitle}>{subtitle}</SubText>}
//       <br />
//       {title && <Title variant="h4" hasText={!!title}>{title}</Title>}
//     </HeadingWrapper>
//   );
// };

// export default FancyHeading;

// src/components/FancyHeading.jsx
import { Box, Typography } from '@mui/material';
import { styled, useMediaQuery, useTheme } from '@mui/system';
import { images } from '../image';

// Helper to split first and last word
const splitTitle = (text) => {
  const words = text.trim().split(' ');
  const firstWord = words.shift();
  const lastWord = words.pop();
  const middleText = words.join(' ');
  return {
    firstWord,
    middleText,
    lastWord,
  };
};

// Styled Components
const HeadingWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'textAlignProp',
})(({ textAlignProp }) => ({
  textAlign: textAlignProp || 'center',
  position: 'relative',
}));

const SubText = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'hasText',
})(({ hasText }) => ({
  // fontWeight: 'bold',
  // fontSize: '22px',
  // color: '#a1a1a1',
  position: 'relative',
  display: 'inline-block',
  ...(hasText && {
    '::after': {
      content: '""',
      backgroundImage: `url(${images.sparkleicon})`,
      backgroundSize: 'contain',
      backgroundRepeat: 'no-repeat',
      position: 'absolute',
      right: '-20px',
      top: '-5px',
      width: '20px',
      height: '20px',
    },
  }),
}));

const Title = styled(Typography)(({ theme }) => ({
  fontWeight: 'bold',
  // fontSize: '28px',
  position: 'relative',
  display: 'inline-block',

  // '.first-word': {
  //   position: 'relative',
  //   display: 'inline-block',
  //   marginRight: '4px',
  //   // paddingLeft: '25px',
  //   '::after': {
  //     content: '""',
  //     backgroundImage: `url(${images.linevectoricon})`,
  //     backgroundSize: 'contain',
  //     backgroundRepeat: 'no-repeat',
  //     position: 'absolute',
  //     left: '-15px',
  //     top: '-5px',
  //     width: '20px',
  //     height: '20px',
  //   },
  // },

  // '.last-word': {
  //   position: 'relative',
  //   display: 'inline-block',
  //   // paddingRight: '90px',
  //   marginLeft: '4px',
  //   '::before': {
  //     content: '""',
  //     backgroundImage: `url(${images.roundsparkleicon})`,
  //     backgroundSize: 'contain',
  //     backgroundRepeat: 'no-repeat',
  //     position: 'absolute',
  //     right: '0',
  //     top: '0',
  //     width: '85px',
  //     height: '35px',
  //   },
  // },
}));

// Main Component
const FancyHeading = ({ subtitle, title, textAlign = 'center' }) => {
  if (!title) return null;

  const { firstWord, middleText, lastWord } = splitTitle(title);

      const theme = useTheme();
      const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <HeadingWrapper textAlignProp={textAlign}>
      {subtitle && (
        <SubText variant={isXs ? "body2" : "body1"} hasText={!!subtitle}>
          {subtitle}
        </SubText>
      )}
      <br />
      <Title variant={isXs ? "h6" : "h5"}>
        <span className="first-word">{firstWord}</span>
        {middleText && ` ${middleText} `}
        <span className="last-word">{lastWord}</span>
      </Title>
    </HeadingWrapper>
  );
};

export default FancyHeading;
