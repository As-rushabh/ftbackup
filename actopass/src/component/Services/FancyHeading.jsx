import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled, useMediaQuery, useTheme } from '@mui/system';
import { images } from '../image';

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

const HeadingWrapper = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'textAlignProp',
})(({ textAlignProp }) => ({
  textAlign: textAlignProp || 'center',
  position: 'relative',
}));

const SubText = styled(Typography, {
  shouldForwardProp: (prop) => prop !== 'hasText',
})(({ hasText }) => ({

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
  position: 'relative',
  display: 'inline-block',
}));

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
