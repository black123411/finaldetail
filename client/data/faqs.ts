export interface FAQ {
  id: string;
  question: string;
  answer: string;
  order: number;
}

export const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'How long does a full detail take?',
    answer: 'A full interior and exterior detail typically takes 4 to 6 hours, depending on vehicle size and condition. I will confirm what is included and how long it should take before the appointment.',
    order: 1
  },
  {
    id: '2',
    question: 'Do you need access to water and power?',
    answer: 'For a car, SUV, or truck, I bring my own water and power. You need a legal parking spot with enough room to work. RVs, boats, and tractors need water on site, and I confirm power before those jobs are booked.',
    order: 2
  },
  {
    id: '3',
    question: 'What is a ceramic coating?',
    answer: 'A ceramic coating is a liquid protection product applied to prepared paint. It adds gloss, water behavior, and resistance to routine contamination and UV exposure. It does not make paint scratch-proof, and the result depends on preparation and maintenance.',
    order: 3
  },
  {
    id: '4',
    question: 'Do I need to be present while you detail my car?',
    answer: 'You do not have to stay while I work. If you are there at the end, we look the vehicle over together. If you are not, I text you when it is done.',
    order: 4
  }
];
