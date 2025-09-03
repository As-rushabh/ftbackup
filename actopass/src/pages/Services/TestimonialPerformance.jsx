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
      <Box sx={{ backgroundColor: "#fafafa", py: 2 }}>
        <TestimonialLeft
          title="Exhibitions and conventions"
          description="You may easily promote and run conventions or exhibitions with the help of FastTicket. Everything, from seamless ticketing to digital marketing, is planned to draw in the correct crowd and guarantee easy admission."
          buttonText="Chat with Us"
          image={images.exhibitions}
        />
        <TestimonialRight
          title="Concerts"
          description="Whether it's a comedy show, concert, or cultural festival, FastTicket allows for accurate crowd targeting according to behaviour and interests.Increased audience, more ticket sales, and more satisfied guests."
          buttonText="Chat with Us"
          image={images.concerts}
        />

        <TestimonialLeft
          title="Targeted Email Marketing"
          description="No dull emails here. You can send your audience stunning, customised campaigns with FastTicket. With captivating material that encourages clicks and sales, you can connect with people who enjoy your events. "
          buttonText="Chat with Us"
          image={images.emailmarketing}
        />
        <TestimonialRight
          title="Digital Marketing and Social Media Management"
          description="Running ads can be overwhelming. Our team helps you manage Facebook, Instagram, and other digital platforms to generate real leads and conversions for your event."
          buttonText="Chat with Us"
          image={images.digitalmarketingsmm}
        />

        <TestimonialLeft
          title="Banner Advertising"
          description="Your event gets seen. With FastTicket banners, you can tap into thousands of weekly impressions and convert browsers into buyers directly on your platform."
          buttonText="Chat with Us"
          image={images.banneradvertising}
        />
        <TestimonialRight
          title="SMS Marketing"
          description="Need urgency? Last-minute offers or quick updates? FastTicket SMS campaigns reach your audience instantly with a 99%+ delivery rate."
          buttonText="Chat with Us"
          image={images.smsmarketing}
        />

        <TestimonialLeft
          title="In-store Marketing"
          description="FastTicket connects you to hundreds of partner outlets where flyers and promotions increase your event’s visibility and boost sales."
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

      <FooterBanner />
    </div>
  );
}
