// Before / after "Major Transformations" for the home page slider section.
// Each entry needs a matched pair: the damaged/defective BEFORE and the
// restored AFTER, ideally shot from the same angle and framing.
// TODO(client): supply real before/after photo pairs. Until this array has
// entries, <BeforeAfterSection/> renders nothing (no placeholder goes live).

export type Transformation = {
  /** Small eyebrow above the title, e.g. 'Insurance · Fire damage'. */
  tag: string
  title: string
  blurb: string
  beforeImage: string
  afterImage: string
  beforeAlt: string
  afterAlt: string
}

export const transformations: Transformation[] = [
  // Example shape (left commented until real photos are supplied):
  // {
  //   tag: 'Remedial · Fire damage',
  //   title: 'Fire-Damaged Factory, Campbelltown',
  //   blurb: 'Made safe and fully reinstated.',
  //   beforeImage: '/images/transformations/factory-before.jpg',
  //   afterImage: '/images/transformations/factory-after.jpg',
  //   beforeAlt: 'Fire-damaged factory interior before remediation',
  //   afterAlt: 'The same factory interior fully reinstated',
  // },
]
