import React from 'react'
import Events from '../Eventsection/Events';

export default function DiscountEvents() {
    const text1 = "Events You Love, Booked Your Way";
    const text2 = "Book It. Love It. ";
    // const text3 = "Tickets Made Easy, Moments Made Unforgettable.";
    // const text4 = "Surat’s Stage Is Set—Get Your Tickets";
    const text5 = "Live It.";
    const [showEvents, setShowEvents] = useState(true);
    const cityName = useSelector(
      (state) => state.city?.selectedCity || "Surat"
    );
    return (
        <>
            <Container>
                <Events
                text1={text1}
                text2={text2}
                text5={text5}
                showEvents={showEvents}
                cityName={cityName}
                />
            </Container>
        </>
    )
}
