import React from 'react'
import FAQsection from '../../images/Services/CommonFaq/FAQsection';
import FooterBanner from '../../component/FooterBanner/FooterBanner';
import { Container } from '@mui/material';
import FancyHeading from '../../component/Services/FancyHeading';

export default function ArtistInfo() {
  const ArtistInfofaqs = [
    {
      question: 'What does your company do?',
      answer: 'We provide innovative tech solutions for businesses.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
    {
      question: 'Where are you located?',
      answer: 'We’re based in San Francisco, CA.',
    },
  ];
  return (
    
    <>
      {/* <Container sx={{ textAlign: 'left'}}>
        <FancyHeading sx={{ textAlign: 'left'}}
          subtitle="Lorem ipsum dolor sit amet, consectetur"
          title="Event ticket printing services"
          textAlign="left" 
        />
      </Container> */}
      {/* <FAQsection faqs={ArtistInfofaqs} /> */}

      <FooterBanner/>
    </>
  )
}
