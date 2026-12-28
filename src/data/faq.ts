/**
 * FAQ is declared once and consumed twice: the visible accordion and the
 * FAQPage structured data. They cannot drift apart.
 */
export const FAQ = [
  {
    question: 'How does Paddlme work?',
    answer:
      'Paddlme is a peer-to-peer marketplace that connects gear owners with people who want to rent it for a few hours, a day or longer. Users can browse listings, check availability, and book equipment all through the app. For owners, it’s an easy way to earn extra income from gear that would otherwise sit unused. For renters, it’s a convenient and affordable way to try new sports or rent gear for holidays and weekend adventures.',
  },
  {
    question: 'How much does it cost to rent or list on Paddlme?',
    answer:
      'It’s free to list your gear on Paddlme, with zero listing fees. Hosts set their own rental prices. For each booking paid through Paddlme, the host pays a 10% service fee on kayaks and SUPs, or 15% on jet skis (and boats when available), automatically deducted from their payout. For customers, it’s free to browse and compare rental options. You pay the price shown for your booking, including any host delivery charges where applicable.',
  },
  {
    question: 'What is the safety checklist?',
    answer:
      'At handover the host records the gear\'s condition, confirms the safety briefing, and the renter acknowledges the gear matches the listing. The 6-digit code is there to prove the checklist has been completed. After completion the booking is moved to active and the hosts payout is initiated.',
  },
  {
    question: 'What kind of equipment is available to rent or list on Paddlme?',
    answer:
      "Paddlme is focused on water sports equipment including kayaks, paddleboards, jet skis, and more. If it floats you'll find it here! Paddlme is purely for rentals only, no selling of any items is allowed on the platform.",
  },
  {
    question: 'What is Paddlme\'s cancellation policy?',
    answer:
      "Cancellations can be made free of charge up to 24 hours prior to the booking start time. Cancellations within 24 hours of the booking start time will be charged at 50% of the rental cost. The only exception is in the event of poor weather, where cancellations are free of charge up to the booking start time. To cancel a booking, please go to 'My Bookings' in your Paddlme account and select the booking you wish to cancel.",
  },
  {
    question: 'How does a security deposit work on Paddlme?',
    answer:
      "A security deposit is a refundable amount optionally set by a host to help protect their equipment against damage, loss, or late returns. It is not a part payment towards the rental itself. If a listing has a security deposit, you'll see the amount in the listing description before you send a booking request. The security deposit is held on your card via Stripe from when you send a request. It is released if a request is declined or if it is cancelled. Equipment with a security deposit must be returned within 7 days of booking, because a card hold lasts about 7 days. When a host marks their equipment as returned, the security deposit is released. Your bank may take a few days to remove the hold on your card. Nothing is deducted automatically from a security deposit. If a host reports any damage or loss, Paddlme's support will review the evidence and you will have a chance to respond. A host may require a security deposit when booking their equipment. This will be clearly stated in the listing description.",
  },
  {
    question: 'What happens if I\'m late returning the equipment?',
    answer:
      "If you're running late, please let your host know as soon as possible, so a later return time can be arranged, especially if you're only slightly delayed. A late return can affect other bookings. Nothing is charged or automatically deducted from the security deposit for a late return. If a host reports any damage or loss, Paddlme's support will review the evidence and you will have a chance to respond.",
  },
  {
    question: 'What happens if it rains or the weather is bad?',
    answer:
      "Bad weather is a part of any water sport! If the host cancels due to bad weather, you'll receive a full refund. If you decide not to go ahead due to the weather, you can cancel free of charge up to the start of your booking. For any other circumstances, our standard cancellation policy applies.",
  },
  {
    question: 'Is there a Paddlme mobile app?',
    answer:
      "Paddlme will be available as both a mobile-responsive web app and dedicated iOS and Android apps. The web app launches first on the Hibiscus Coast in 2027, with the native apps to follow.",
  },
] as const;

export const faqSchema = {
  '@type': 'FAQPage',
  mainEntity: FAQ.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
};
