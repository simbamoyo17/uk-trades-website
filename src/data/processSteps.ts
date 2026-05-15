export type ProcessStep = {
  step: number
  title: string
  description: string
}

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: 'Brief & diagnostics',
    description:
      'We capture scope, constraints and access — then schedule the right lead engineer for a precise site visit or remote triage.',
  },
  {
    step: 2,
    title: 'Transparent proposal',
    description:
      'You receive a clear quotation, programme outline and RAMS pack. No surprise line items.',
  },
  {
    step: 3,
    title: 'Delivery & reporting',
    description:
      'Work is executed to method statements with photographic updates and snag-free handover documentation.',
  },
  {
    step: 4,
    title: 'Aftercare',
    description:
      'Warranty registration, seasonal reminders and a direct line for any post-completion queries.',
  },
]
