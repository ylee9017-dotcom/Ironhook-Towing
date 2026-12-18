import { CORE_PAGES } from './corePages';
import { LOCATION_PAGES, MAP_PINS } from './locationPages';
import { RESOURCE_PAGES } from './resourcePages';
import { ROADSIDE_PAGES } from './roadsidePages';
import { TOWING_PAGES } from './towingPages';
import type { PageData } from '../../types/site';

export const ALL_PAGES: PageData[] = [
  ...CORE_PAGES,
  ...TOWING_PAGES,
  ...ROADSIDE_PAGES,
  ...LOCATION_PAGES,
  ...RESOURCE_PAGES,
];

export { MAP_PINS };
