import { COMPANIES } from './companies';
import type { Company } from '../types';

export interface CompanyAssetEntry {
  companyId: string;
  companyName: string;
  companyLogo: string;
  companyCover: string;
  companyAvatar: string;
  industry: string;
  brandColor: string;
  accentColor: string;
  location: string;
  companySize: Company['size'];
  rating: number;
  description: string;
  openPositions: number;
}

export const COMPANY_ASSETS: Record<string, CompanyAssetEntry> = Object.fromEntries(
  COMPANIES.map((c) => [
    c.id,
    {
      companyId: c.id,
      companyName: c.name,
      companyLogo: c.companyLogo,
      companyCover: c.companyCover,
      companyAvatar: c.companyAvatar,
      industry: c.industry,
      brandColor: c.brandColor,
      accentColor: c.brandSecondary,
      location: c.headquarters,
      companySize: c.size,
      rating: c.rating,
      description: c.description,
      openPositions: c.openPositions,
    },
  ])
);

export function getCompanyAsset(companyId: string): CompanyAssetEntry | undefined {
  return COMPANY_ASSETS[companyId];
}
