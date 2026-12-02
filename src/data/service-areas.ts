/**
 * Service area configuration.
 *
 * IMPORTANT: Confirm actual coverage with the business before launch.
 * These are potential markets in Southwest Georgia — edit this list to match
 * the areas South Georgia Roof Care actually serves.
 */
export interface ServiceArea {
  name: string;
  county?: string;
}

export const serviceAreas: ServiceArea[] = [
  { name: 'Albany', county: 'Dougherty County' },
  { name: 'Leesburg', county: 'Lee County' },
  { name: 'Camilla', county: 'Mitchell County' },
  { name: 'Moultrie', county: 'Colquitt County' },
  { name: 'Sylvester', county: 'Worth County' },
  { name: 'Tifton', county: 'Tift County' },
];

export const serviceRegionLabel = 'Southwest Georgia';

export const serviceAreaNote =
  'Not sure if we cover your area? Give us a call — if your community is nearby, chances are we can help.';
