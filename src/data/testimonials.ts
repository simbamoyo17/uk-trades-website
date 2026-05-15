export type Testimonial = {
  quote: string
  name: string
  role: string
  location: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'They recommissioned our plant room over a weekend without dropping tenant comfort. Reporting was clearer than our FM provider has ever delivered.',
    name: 'Harriet V.',
    role: 'Asset Manager',
    location: 'Manchester',
    rating: 5,
  },
  {
    quote:
      'From consumer unit upgrade to EV charger — tidy cabling, dust sheets everywhere, and the team actually answered the phone after 18:00.',
    name: 'James O’Connell',
    role: 'Homeowner',
    location: 'Harrogate',
    rating: 5,
  },
  {
    quote:
      'We use Sterling Meridian across a 120-unit BTR scheme. Response times are consistently under two hours for urgent leaks.',
    name: 'Priya Shah',
    role: 'Operations Director',
    location: 'Leeds',
    rating: 5,
  },
  {
    quote:
      'Their heating engineers diagnosed a recurring lockout in one visit. Transparent pricing and no upsell — rare in this trade.',
    name: 'Daniel Frost',
    role: 'Facilities Lead',
    location: 'Sheffield',
    rating: 5,
  },
  {
    quote:
      'Landscaping and external lighting were delivered to an architectural spec. Snagging was genuinely minimal.',
    name: 'Eleanor Wright',
    role: 'Private Client',
    location: 'Ilkley',
    rating: 5,
  },
]
