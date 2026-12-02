/**
 * Research references for The Science page.
 *
 * Accuracy rules for this file:
 * - Findings listed as `verifiedFindings` were taken directly from the cited
 *   source documents. Do not add findings that cannot be traced to a source.
 * - Laboratory results are not the same as real-world roof performance, and
 *   the page copy must present them that way.
 * - South Georgia Roof Care has NOT confirmed which treatment product it
 *   uses. Nothing here implies affiliation with Roof Maxx or that Apex 1132
 *   is the treatment being applied.
 */
export interface ResearchDocument {
  title: string;
  organization: string;
  published: string;
  summary: string;
  verifiedFindings: string[];
  sourceUrl: string;
  /** Direct PDF link, when the source is a document. */
  pdfUrl?: string;
  status: 'verified' | 'pending-verification';
  note?: string;
}

export const researchDocuments: ResearchDocument[] = [
  {
    title:
      'Characterization of Prototype Asphalt Shingle Rejuvenator (Phase 1 Screening)',
    organization:
      'PRI Asphalt Technologies, Inc. for Iowa State University / CTRE',
    published: 'November 24, 2020',
    summary:
      'An initial laboratory screening of a prototype bio-based asphalt shingle rejuvenator, evaluating application rates and key performance properties on aged shingles.',
    verifiedFindings: [
      'Screening identified an application rate of 200 sq ft per gallon as producing the best overall results among the rates tested.',
      'Wet and dry granule adhesion at that rate was significantly better than at lighter application rates — noted by the lab as a major benefit.',
      'Flexibility improvement was noted at elevated temperatures (100–105°F).',
      'Treated shingles darkened at first, with the color change weathering off quickly.',
    ],
    sourceUrl:
      'https://soylei.com/wp-content/plugins/soylei-product-surfaces/assets/documents/apex-1132-pri-reports-2020-2021-2024.pdf',
    pdfUrl:
      'https://soylei.com/wp-content/plugins/soylei-product-surfaces/assets/documents/apex-1132-pri-reports-2020-2021-2024.pdf',
    status: 'verified',
  },
  {
    title: 'Test and Evaluation Final Report: Prototype Shingle Rejuvenators',
    organization: 'PRI Asphalt Technologies, Inc. for SoyLei Innovations, LLC',
    published: 'July 7, 2021',
    summary:
      'A comparative laboratory evaluation of three prototype shingle rejuvenators applied to aged architectural shingles at 200 sq ft per gallon, ranking color change, granule adhesion, and tear strength against untreated control shingles.',
    verifiedFindings: [
      'Three prototype rejuvenator formulations were compared on aged architectural shingles removed from a Florida home.',
      'Properties evaluated against untreated controls included color change, wet and dry granule adhesion, and tear strength using standardized ASTM test methods.',
    ],
    sourceUrl:
      'https://soylei.com/wp-content/plugins/soylei-product-surfaces/assets/documents/apex-1132-pri-reports-2020-2021-2024.pdf',
    pdfUrl:
      'https://soylei.com/wp-content/plugins/soylei-product-surfaces/assets/documents/apex-1132-pri-reports-2020-2021-2024.pdf',
    status: 'verified',
  },
  {
    title: 'Shingle Rejuvenator Study on Simulated Roof Decks',
    organization: 'KFG Consulting / PRI Asphalt Technologies, Inc. for SoyLei Innovative Products',
    published: 'November 10, 2024',
    summary:
      'A laboratory study applying prototype rejuvenators to roughly 13-year-old asphalt shingles mounted on miniature test roofs built to simulate real application conditions, measuring durability, environmental, and fire-safety properties.',
    verifiedFindings: [
      'Pliability/flexibility and granule adhesion of the aged shingles improved after rejuvenator application — properties the lab tied to shingle durability and life cycle.',
      'Rejuvenator application had no significant impact on fire resistance or hail impact resistance in the configurations tested.',
      'Simulated-rain leachate testing of the tested sample gave no indication of detrimental environmental effects (volatiles, chlorides, sulfates, PAHs, PCBs, metals, pH).',
      'Application caused a slight, notable change in shingle color, which the lab characterized as potentially an aesthetic plus.',
    ],
    sourceUrl:
      'https://soylei.com/wp-content/plugins/soylei-product-surfaces/assets/documents/apex-1132-pri-reports-2020-2021-2024.pdf',
    pdfUrl:
      'https://soylei.com/wp-content/plugins/soylei-product-surfaces/assets/documents/apex-1132-pri-reports-2020-2021-2024.pdf',
    status: 'verified',
    note: 'The lab recommended further study of long-term life cycle and re-application timing — questions laboratory testing has not yet answered.',
  },
];

export const marketReference = {
  title: 'Roof rejuvenation as a replacement alternative',
  organization: 'Roof Maxx Technologies (market reference)',
  url: 'https://roofmaxx.com/roof-replacement-alternative/',
  note: 'Roof Maxx is a national roof rejuvenation brand and a useful reference for how the category is presented to homeowners. South Georgia Roof Care is not affiliated with Roof Maxx, and claims on that site describe their product — not ours.',
} as const;

export const educationalVideo = {
  title: 'How asphalt shingle rejuvenation works',
  youtubeId: 'obFrL7nXlTo',
  url: 'https://youtu.be/obFrL7nXlTo',
  description:
    'An educational overview of why asphalt shingles age and how rejuvenation treatments are intended to help.',
} as const;
