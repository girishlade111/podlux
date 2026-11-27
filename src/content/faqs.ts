export interface FAQRecord {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQRecord[] = [
  {
    id: "faq-01",
    question: "How can I listen to your podcast episodes?",
    answer:
      "You can stream every episode directly from the Podlux website, or find us on Spotify, Apple Podcasts, Google Podcasts, SoundCloud, and Pocket Casts new episodes drop regularly.",
  },
  {
    id: "faq-02",
    question: "Can I suggest a topic or guest for the show?",
    answer:
      "Absolutely — we love hearing from our listeners. Send your topic or guest suggestions through our contact page or email us directly, and our team will review every submission.",
  },
  {
    id: "faq-03",
    question: "Do you accept sponsorships or brand collaborations?",
    answer:
      "Yes, Podlux partners with brands and businesses for sponsored episodes and collaborations. Reach out via our contact form with your proposal, and our team will get back to you.",
  },
  {
    id: "faq-04",
    question: "How can I become a guest on the podcast?",
    answer:
      "If you have a story, expertise, or insight worth sharing, fill out our guest application form on the Host page. Our team reviews applications and reaches out to schedule a recording.",
  },
  {
    id: "faq-05",
    question: "Where can I access new episode notifications?",
    answer:
      "Subscribe to our newsletter or follow us on YouTube, Instagram, Facebook, TikTok, and X to get notified the moment a new episode goes live.",
  },
  {
    id: "faq-06",
    question: "How can I contact Podlux for more information?",
    answer:
      "You can reach us anytime at info@podlux.com or through the contact form on our website — we typically respond within 1–2 business days.",
  },
];
