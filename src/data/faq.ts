export type FaqItem = {
  question: string
  answer: string
}

export const faq: FaqItem[] = [
  {
    question: 'How quickly can you attend an emergency?',
    answer:
      'Our emergency desk triages calls in minutes. Where safe to do so, we aim for same-day attendance across our core regions — with honest ETAs if traffic or parts dictate a short delay.',
  },
  {
    question: 'Do you provide fixed quotations?',
    answer:
      'Yes. For scoped works we issue itemised fixed prices. Open-ended investigations are quoted in staged bands so you retain control of spend.',
  },
  {
    question: 'Are your engineers directly employed?',
    answer:
      'Core electrical, plumbing and heating teams are employed and audited. Specialist partners are vetted, insured and briefed to our site standards.',
  },
  {
    question: 'Can you work in occupied homes and live sites?',
    answer:
      'Daily. We segregate work areas, run HEPA vacuums where needed, and schedule noisy tasks to agreed windows.',
  },
  {
    question: 'What warranties do you offer?',
    answer:
      'Labour is guaranteed for twelve months. Manufacturer warranties apply to materials and plant — we register these on your behalf where required.',
  },
  {
    question: 'Do you handle compliance paperwork?',
    answer:
      'Certificates, minor works, gas safety records and photographic evidence packs are uploaded to your inbox or CAFM on completion.',
  },
]
