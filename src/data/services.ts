import type { LucideIcon } from 'lucide-react'
import {
  Cable,
  DoorOpen,
  Drill,
  Droplets,
  Fan,
  Hammer,
  HardHat,
  Home,
  Leaf,
  PaintBucket,
  ShieldCheck,
  Sparkles,
  Sun,
  ThermometerSun,
  Wrench,
  Zap,
} from 'lucide-react'

export type ServiceItem = {
  title: string
  description: string
  icon: LucideIcon
}

export const services: ServiceItem[] = [
  {
    title: 'Electrical & smart installs',
    description:
      'Consumer units, EV chargers, fault finding, testing & certification with digital handover packs.',
    icon: Zap,
  },
  {
    title: 'Plumbing & leak response',
    description:
      'Pressurisation issues, bathrooms, mains upgrades and trace-and-access with minimal reinstatement.',
    icon: Droplets,
  },
  {
    title: 'Boilers & heating',
    description:
      'Installations, powerflushing, diagnostics and seasonal servicing with transparent efficiency data.',
    icon: ThermometerSun,
  },
  {
    title: 'HVAC & ventilation',
    description:
      'Heat recovery, air handling and comfort cooling — balanced for airtight modern envelopes.',
    icon: Fan,
  },
  {
    title: 'Construction & fabric',
    description:
      'Structural alterations, fire compartmentation and high-spec finishing for live environments.',
    icon: HardHat,
  },
  {
    title: 'Roofing & weathering',
    description:
      'Flat and pitched systems, lightning protection interfaces and thermal upgrades.',
    icon: Home,
  },
  {
    title: 'Engineering support',
    description:
      'LV distribution, containment, commissioning witness and O&M documentation.',
    icon: Cable,
  },
  {
    title: 'Property maintenance',
    description:
      'Planned preventative schedules, void turnaround and reactive desk for portfolios.',
    icon: Wrench,
  },
  {
    title: 'Landscaping & externals',
    description:
      'Drainage, paving, softworks and external lighting for premium kerb appeal.',
    icon: Leaf,
  },
  {
    title: 'Decorating',
    description:
      'Airless spraying, heritage substrates and defect-free snagging prior to handover.',
    icon: PaintBucket,
  },
  {
    title: 'Specialist cleaning',
    description:
      'Post-build, high-level and stone care with RAMS aligned to your site rules.',
    icon: Sparkles,
  },
  {
    title: 'Security & access',
    description:
      'CCTV, access control and integrated alarm circuits with clean cable management.',
    icon: ShieldCheck,
  },
  {
    title: 'Joinery & interiors',
    description:
      'Bespoke storage, fire doors and acoustic upgrades with factory-grade tolerances.',
    icon: Hammer,
  },
  {
    title: 'Garage doors & automation',
    description:
      'Sectional and roller installs, force testing and smart operator integration.',
    icon: DoorOpen,
  },
  {
    title: 'Solar & storage',
    description:
      'Roof surveys, string design, inverter commissioning and export limitation compliance.',
    icon: Sun,
  },
  {
    title: 'Handyman & snag teams',
    description:
      'Rapid multi-trade visits for punch lists, tenant make-goods and warranty periods.',
    icon: Drill,
  },
]
