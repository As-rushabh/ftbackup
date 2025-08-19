import React from 'react'
import FAQsection from '../../images/Services/CommonFaq/FAQsection'
import FooterBanner from '../../component/FooterBanner/FooterBanner'
import TestimonialLeft from '../../component/Services/Testimonial/TestimonialLeft'
import { Box } from '@mui/material'
import { images } from '../../component/image'
import TestimonialRight from '../../component/Services/Testimonial/TestimonialRight'
import MarketingSection from '../../component/Services/Testimonial/MarketingSection'
import InquiryForm from '../../component/Services/InquiryForm'


export default function TestimonialPerformance() {
  const Testimonialfaqs = [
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
    <div>
              <MarketingSection />
              <Box sx={{ backgroundColor:"#fafafa", py: 2 }}>
                <TestimonialLeft
                  title="Exhibitions and conventions"
                  description="Undoubltedly, Platinumlist has the biggest number of active Desi clientele in the Middle East. Combining tools such as digital marketing via Facebook, Instagram, Twitter as well as....."
                  buttonText="Chat with Us"
                  image={images.exhibitions}  
                />
                <TestimonialRight
                  title="Concerts"
                  description="Precise targeting and segmentation is one of the main drivers of a successful marketing campaign. Platinumlist marketing team used advance user segmentation techniques by buyers' interests, behavior..."
                  buttonText="Chat with Us"
                  image={images.concerts}                  
                />

                <TestimonialLeft
                  title="Targeted Email Marketing"
                  description="Never send a boring email again. We craft beautifully-designed, bespoke email campaigns, with carefully curated content. Over the years, we have grown quality and comprehensive data of our subscribers’ profiles, inluding interests and demographics. "
                  buttonText="Chat with Us"
                  image={images.emailmarketing}
                />
                <TestimonialRight
                  title="Digital Marketing and Social Media Management"
                  description="Don’t have time to manage the ever-evolving realm of Digital? We always make sure we are on top of our Digital Marketing game. Our social media experts will save you from all the hassle, making sure to get the optimal conversions for your investment."
                  buttonText="Chat with Us"
                  image={images.digitalmarketingsmm}                  
                />

                <TestimonialLeft
                  title="Banner Advertising"
                  description="Average impressions per week: 130,000 to 400,000 One of the most effective ways to convert customers is to leverage the power of display banner ads. Through the years, we have seen significant numbers of conversions coming from website banners."
                  buttonText="Chat with Us"
                  image={images.banneradvertising}
                />
                <TestimonialRight
                  title="SMS Marketing"
                  description="Average deliverability rate: 99.9% If you have a message that demands urgent delivery such as limited time offers or last minute promotions, SMS marketing is one of the best ways to reach your clientele on an immediate basis."
                  buttonText="Chat with Us"
                  image={images.smsmarketing}                  
                />

                <TestimonialLeft
                  title="In-store Marketing"
                  description="Accessibility to hundreds of partner outlets Flyer placements in hundreds of our strategically-located physical partner outlets greatly adds to your product’s visibility nationwide."
                  buttonText="Chat with Us"
                  image={images.instoermarketing}
                />
                
              </Box>


      {/* <Exhibitions/>
      <Concerts />
      <EmailMarketing />
      <DigitalMarketingandSMM />
      <BannerAdvertising />
      <SMSMarketing />
      <InstoreMarketing /> */}

      {/* <Box sx={{ backgroundColor: '#fff', maxWidth: '100%'}}>
        <InquiryForm />
      </Box> */}


      {/* <FAQsection faqs={Testimonialfaqs} /> */}

      <FooterBanner/>

    </div>
  )
}
