/**
 * FAQ is declared once and consumed twice: the visible accordion and the
 * FAQPage structured data. They cannot drift apart.
 */
export const FAQ = [
  {
    question: 'How much does it cost to list my gear?',
    answer:
      'Nothing. Listing on Paddlme is completely free, no upfront cost, no monthly fee, no subscription. We only charge a 10% service fee when a booking is completed. If your gear doesn’t rent, you owe us nothing.',
  },
  {
    question: 'What happens if a renter damages my gear?',
    answer:
      'Every booking on Paddlme includes owner gear protection. You also stay in control: you choose who rents your gear, set your own availability, and can require a security deposit. Your gear, your rules.',
  },
  {
    question: 'What gear can I list or rent?',
    answer:
      'Any water sports equipment. Kayaks, SUP boards, canoes, jet skis, wakeboards and more. If it floats and someone nearby wants to use it, it belongs on Paddlme.',
  },
  {
    question: 'When and where is Paddlme launching?',
    answer:
      'We’re launching first on the Hibiscus Coast in 2026, followed by an NZ-wide rollout. Join the waitlist and you’ll be the first to know when we go live in your area.',
  },
  {
    question: 'Is Paddlme available on iOS and Android?',
    answer:
      'Yes, Paddlme will be available on both iOS and Android at launch. Join the waitlist now and we’ll send you the download link the moment the app is live.',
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
