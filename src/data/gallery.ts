export type GalleryItem = {
  id: string
  title: string
  category: string
  imageUrl: string
  beforeUrl?: string
  afterUrl?: string
  caption: string
  aspectClass?: string
}

/** Unsplash CDN — verified 200 responses; trades / construction / UK-relevant imagery */
const u = (id: string, w: number, h?: number) => {
  const params = new URLSearchParams({
    auto: 'format',
    fit: 'crop',
    w: String(w),
    q: '80',
  })
  if (h) params.set('h', String(h))
  return `https://images.unsplash.com/${id}?${params.toString()}`
}

export const gallery: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Heritage rewire & containment',
    category: 'Electrical',
    imageUrl: u('photo-1621905252507-b35492cc74b4', 1200, 1500),
    beforeUrl: u('photo-1581094794329-c8112a89af12', 900, 675),
    afterUrl: u('photo-1581091226825-a6a2a5aee158', 900, 675),
    caption: 'Concealed containment, labelled circuits, photographic O&M.',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g2',
    title: 'Plant room optimisation',
    category: 'HVAC',
    imageUrl: u('photo-1504328345606-18bbc8c9d7d1', 1200, 1600),
    caption: 'Hydronic balancing and insulation upgrades for efficiency targets.',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'g3',
    title: 'Bathroom fabric rebuild',
    category: 'Plumbing',
    imageUrl: u('photo-1552321554-5fefe8c9ef14', 1200, 1200),
    beforeUrl: u('photo-1522708323590-d24dbb6b0267', 900, 675),
    afterUrl: u('photo-1556911220-bff31c812dba', 900, 675),
    caption: 'Trace, repair, retile — single point of responsibility.',
    aspectClass: 'aspect-square',
  },
  {
    id: 'g4',
    title: 'Commercial roof recovery',
    category: 'Roofing',
    imageUrl: u('photo-1503387762-592deb58ef4e', 1200, 960),
    caption: 'Infrared scan-led replacement with warranty-backed membranes.',
    aspectClass: 'aspect-[5/4]',
  },
  {
    id: 'g5',
    title: 'Landscaped arrival court',
    category: 'Landscaping',
    imageUrl: u('photo-1600585154340-be6161a56a0c', 1200, 1500),
    beforeUrl: u('photo-1564013799919-ab600027ffc6', 900, 675),
    afterUrl: u('photo-1600607687939-ce8a6c25118c', 900, 675),
    caption: 'Drainage-first sub-base, lighting design, low-maintenance planting.',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'g6',
    title: 'Solar & battery retrofit',
    category: 'Renewables',
    imageUrl: u('photo-1508514177221-188b1cf16e9d', 1200, 1600),
    caption: 'G99 paperwork, export limitation, monitoring app handover.',
    aspectClass: 'aspect-[3/4]',
  },
]
