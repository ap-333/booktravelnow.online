import type { FaqItem } from "@/components/FAQAccordion";
import { siteConfig } from "@/config/site";

const PHONE = siteConfig.phoneDisplay;

/** Ten homepage FAQs, in the order specified for the launch brief. */
export const homeFaqs: FaqItem[] = [
  {
    q: "How do I book a bus ticket with BookTravelNow?",
    a: `Call our booking desk at ${PHONE} and tell us where and when you want to travel. We explore the ticket options available through our booking channels, walk you through pricing and any applicable fees, and process a reservation only after you clearly authorize it. Calling does not create a reservation by itself.`,
  },
  {
    q: "Can I book one-way and round-trip bus tickets?",
    a: "Yes. We assist with one-way and round-trip requests, as well as longer journeys between cities and across states. Whether a particular itinerary can be booked depends on availability and the operator's conditions at the time you call.",
  },
  {
    q: "What information do I need to provide?",
    a: "Typically your departure and destination cities, preferred travel dates, the number of passengers, and the names of the travelers as they appear on their identification. If you proceed to a booking, you will also provide payment details to complete the transaction. We will tell you what is needed for your specific request.",
  },
  {
    q: "Can I request a particular bus operator?",
    a: "You are welcome to tell us your preference. We will check whether options with that operator are available through our booking channels, but we cannot guarantee access to any specific operator, schedule or fare.",
  },
  {
    q: "Are ticket prices the same as transportation provider prices?",
    a: "Not necessarily. We are an independent booking service, and the price you are quoted may differ from what a transportation operator charges when sold directly. We explain the ticket price and any service fee before you authorize payment so you can compare and decide.",
  },
  {
    q: "Are there additional booking service fees?",
    a: "Our booking assistance may include a service fee in addition to the ticket price. Any applicable fee is disclosed to you on the call before you authorize payment, and it is described in our Terms & Conditions and Refund Policy.",
  },
  {
    q: "Can I change my bus reservation?",
    a: "Possibly. Changes are subject to the operator's fare rules and to whether we have access to the booking in question. Call us with your reservation details and we will explain what is possible, along with any fees or fare differences, before you decide.",
  },
  {
    q: "How do I cancel my reservation?",
    a: "Call our booking desk as soon as possible with your reservation details. Whether a ticket can be cancelled or refunded depends on the operator's conditions, so we will explain the options and any charges before you confirm. See our Cancellation Policy and Refund Policy for details.",
  },
  {
    q: "How will I receive my booking confirmation?",
    a: "After your booking is successfully processed, you receive reservation details from us. We will tell you how confirmation is delivered when you complete your booking. If you do not receive it, call us and we will help.",
  },
  {
    q: "Is BookTravelNow an official bus transportation company?",
    a: "No. BookTravelNow is an independent travel booking service operated by TECH WORLD IT. We do not operate buses, and we are not the official website or customer support department of any transportation operator. The operators provide the transportation services.",
  },
];

export const busBookingFaqs: FaqItem[] = [
  {
    q: "Does calling BookTravelNow automatically book my ticket?",
    a: "No. A call is a conversation about your trip. We only process a booking after you review the available option, the total price and the conditions, and then explicitly authorize it.",
  },
  {
    q: "Can you guarantee a seat on a specific bus or date?",
    a: "No. Availability and fares change and are confirmed only at the time of booking. We will tell you what is available when you call.",
  },
  {
    q: "What is the difference between your price and the operator's price?",
    a: "The ticket fare is set by the transportation operator. Our service may add a booking service fee, which we disclose before you authorize payment. Because we are independent, our total may differ from buying directly from an operator.",
  },
  {
    q: "Can I book for more than one passenger?",
    a: "Yes, we can help with group requests. Please have each traveler's name as it appears on their identification ready when you call.",
  },
  {
    q: "What if I need to change or cancel after booking?",
    a: "Call us with your reservation details. Changes and refunds depend on the operator's conditions, and we will explain what applies to your ticket and any associated fees.",
  },
  {
    q: "Are you affiliated with any bus company?",
    a: "No. We are an independent agency and make no claim of affiliation, partnership or authorization from any bus operator.",
  },
];

/** Full FAQ page, grouped by topic. */
export const faqGroups: { id: string; title: string; items: FaqItem[] }[] = [
  {
    id: "bus-ticket-bookings",
    title: "Bus ticket bookings",
    items: [
      homeFaqs[0],
      homeFaqs[1],
      homeFaqs[2],
      homeFaqs[3],
      {
        q: "Do you offer flights, hotels or trains?",
        a: "No. At this time BookTravelNow focuses exclusively on intercity bus ticket booking assistance.",
      },
    ],
  },
  {
    id: "ticket-availability",
    title: "Ticket availability",
    items: [
      {
        q: "How do I know whether a bus ticket is available?",
        a: "Our booking team checks the options accessible through our booking channels while you are on the call. Availability is confirmed only at that moment and can change quickly.",
      },
      {
        q: "Can I reserve a ticket and decide later?",
        a: "We do not hold tickets without a completed booking. If you need time to decide, you are welcome to call back, but availability and fares may change in the meantime.",
      },
      {
        q: "Are all routes and operators available?",
        a: "No. We cannot promise access to every route, operator, schedule or fare class. We will let you know what we can offer for your request.",
      },
    ],
  },
  {
    id: "booking-charges",
    title: "Booking charges",
    items: [
      homeFaqs[4],
      homeFaqs[5],
      {
        q: "When do I pay?",
        a: "You pay only after you have reviewed the total price, including any service fee, and explicitly authorized the booking on the call. We will explain the payment method options when you call.",
      },
      {
        q: "Can the price change after I call?",
        a: "Fares are set by the operators and may change until a booking is completed. The price you authorize is the price we process.",
      },
    ],
  },
  {
    id: "reservation-confirmation",
    title: "Reservation confirmation",
    items: [
      homeFaqs[8],
      {
        q: "What if I do not receive my confirmation?",
        a: `Call the booking desk at ${PHONE} with the details of your booking and we will help locate it and resend your confirmation where possible.`,
      },
    ],
  },
  {
    id: "changes-and-cancellations",
    title: "Changes and cancellations",
    items: [homeFaqs[6], homeFaqs[7]],
  },
  {
    id: "refund-requests",
    title: "Refund requests",
    items: [
      {
        q: "Will I get a refund if I cancel?",
        a: "Not always. Refund eligibility depends on the operator's fare rules and on how and when you cancel. We never promise a refund, and we explain what is possible before you decide. See our Refund Policy.",
      },
      {
        q: "How long do refunds take?",
        a: "Timelines depend on the operator and on your payment provider, and are not controlled by us alone. We cannot promise instant refunds.",
      },
      {
        q: "Is the booking service fee refundable?",
        a: "Treatment of the service fee is described in our Refund Policy and disclosed before you authorize a booking.",
      },
    ],
  },
  {
    id: "independent-agency-status",
    title: "Independent agency status",
    items: [
      homeFaqs[9],
      {
        q: "Who operates BookTravelNow.online?",
        a: "BookTravelNow.online is operated by TECH WORLD IT.",
      },
      {
        q: "Do you have partnerships with transportation operators?",
        a: "We do not claim any official partnership, exclusive fare or direct affiliation with any transportation operator. Tickets are offered subject to availability through our booking channels.",
      },
    ],
  },
  {
    id: "contact-and-privacy",
    title: "Contact and privacy",
    items: [
      {
        q: "How can I contact BookTravelNow?",
        a: `Call the booking desk at ${PHONE}.`,
      },
      {
        q: "How do you handle my personal information?",
        a: "We use the information you provide to handle your booking request and to operate and improve our services. Calls may be recorded, and the site may use analytics and advertising cookies if you consent. See our Privacy Policy for details and your choices.",
      },
    ],
  },
];
