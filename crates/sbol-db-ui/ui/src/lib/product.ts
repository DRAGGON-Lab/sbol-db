import { brand } from "@sbol-db-brand";

import { brandNames } from "@/branding/names";

export const PRODUCT_NAME = brand.name;
export const PRODUCT_TAGLINE = "Biological design infrastructure";
export const DEFAULT_INSTANCE_NAME: string = brandNames["sbol-db"];

/**
 * Show custom deployment names alongside the theme's product identity.
 */
export function deploymentName(name: string | null | undefined): string | null {
  const normalized = name?.trim();
  const comparison = normalized?.toLowerCase();
  if (
    !normalized ||
    comparison === DEFAULT_INSTANCE_NAME.toLowerCase() ||
    comparison === PRODUCT_NAME.toLowerCase()
  ) {
    return null;
  }
  return normalized;
}

export function productDocumentTitle(
  instanceName: string | null | undefined
): string {
  const deployment = deploymentName(instanceName);
  return deployment ? `${PRODUCT_NAME} · ${deployment}` : PRODUCT_NAME;
}
