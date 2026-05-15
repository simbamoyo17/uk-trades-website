import type { LucideIcon } from 'lucide-react'
import { BadgeCheck, Clock3, Headphones, Shield } from 'lucide-react'

export type WhyChooseItem = {
  title: string
  description: string
  icon: LucideIcon
}

export const whyChooseUs: WhyChooseItem[] = [
  {
    title: 'Guaranteed workmanship',
    description:
      '12-month labour warranty and manufacturer-backed materials — documented in every handover pack.',
    icon: BadgeCheck,
  },
  {
    title: 'Certified specialists',
    description:
      'Gas Safe, NICEIC-aligned electrical processes, SSSTS site leads and RAMS reviewed before mobilisation.',
    icon: Shield,
  },
  {
    title: 'Rapid mobilisation',
    description:
      'Dedicated coordinators and stocked vans mean fewer return visits and faster reinstatement.',
    icon: Clock3,
  },
  {
    title: '24/7 emergency desk',
    description:
      'Real humans, not bots. We escalate water ingress, total loss of power and heating outages immediately.',
    icon: Headphones,
  },
]
