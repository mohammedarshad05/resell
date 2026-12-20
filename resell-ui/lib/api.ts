import type {
  BrandModelCatalog,
  PhoneFinishVariant,
  PhoneModelItem,
} from "@/app/phones/models";

const DEFAULT_API_BASE_URL = "http://127.0.0.1:8000";

export function getApiBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!raw) return DEFAULT_API_BASE_URL;
  return raw.replace(/\/+$/, "");
}

export interface ApiCategoryItem {
  id: number;
  slug: string;
  name: string;
  isActive: boolean;
}

export interface ApiBrandSummary {
  id: number;
  slug: string;
  name: string;
  modelCount: number;
}

export interface ApiModelSummary {
  id: number;
  slug: string;
  name: string;
  series: string;
  specs: string;
  finish: string;
  imageUrl: string | null;
}

export interface ApiPaginationMeta {
  limit: number;
  nextCursor: number | null;
  hasMore: boolean;
}

export interface ApiBrandModelsResponse {
  brand: {
    id: number;
    slug: string;
    name: string;
  };
  seriesTabs: string[];
  models: ApiModelSummary[];
  pagination?: ApiPaginationMeta;
}

export interface ApiModelDetailResponse {
  brand: {
    id: number;
    slug: string;
    name: string;
  };
  model: ApiModelSummary;
  variants: {
    id: number;
    slug: string;
    label: string;
    resaleValue: number;
  }[];
}

export interface ApiGlobalSearchModel extends ApiModelSummary {
  brandSlug: string;
  brandName: string;
}

export interface ApiPhoneLoginResponse {
  id: number;
  countryCode: string;
  phoneNumber: string;
  fullPhone: string;
  isNewUser: boolean;
}

export interface ApiQuoteItem {
  id: number;
  brand: string | null;
  brandSlug: string | null;
  model: string | null;
  modelSlug: string | null;
  imageUrl: string | null;
  variant: string | null;
  variantSlug: string | null;
  baseResaleValue: number | null;
  screenCondition: string;
  batteryHealth: string;
  hasBoxAndCharger: boolean;
  hasBill: boolean;
  estimatedPrice: number;
  createdAt: string;
}

const VALID_FINISHES: ReadonlySet<string> = new Set([
  "violet",
  "sky",
  "obsidian",
  "mint",
  "sand",
  "cobalt",
]);

function normalizeFinish(finish: string): PhoneFinishVariant {
  return VALID_FINISHES.has(finish) ? (finish as PhoneFinishVariant) : "obsidian";
}

export function mapApiModelSummaryToItem(model: ApiModelSummary): PhoneModelItem {
  return {
    id: model.slug,
    name: model.name,
    series: model.series,
    specs: model.specs,
    variant: normalizeFinish(model.finish),
    imageUrl: model.imageUrl,
    variants: [],
  };
}

export function mapApiBrandModelsToCatalog(
  payload: ApiBrandModelsResponse,
): BrandModelCatalog {
  return {
    seriesTabs: payload.seriesTabs,
    models: payload.models.map(mapApiModelSummaryToItem),
  };
}

export function mapApiModelDetailToItem(
  payload: ApiModelDetailResponse,
): PhoneModelItem {
  return {
    id: payload.model.slug,
    name: payload.model.name,
    series: payload.model.series,
    specs: payload.model.specs,
    variant: normalizeFinish(payload.model.finish),
    imageUrl: payload.model.imageUrl,
    variants: payload.variants.map((v) => ({
      id: v.slug,
      label: v.label,
      resaleValue: v.resaleValue,
    })),
  };
}

async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    let message = `API request failed (${response.status})`;
    try {
      const errorBody = (await response.json()) as { error?: string };
      if (errorBody?.error) message = errorBody.error;
    } catch {
      // Ignore JSON parse errors on non-JSON error responses
    }
    throw new Error(message);
  }

  return (await response.json()) as T;
}

export async function fetchCategories(): Promise<ApiCategoryItem[]> {
  return apiFetch<ApiCategoryItem[]>("/api/categories");
}

export async function fetchPhoneBrands(): Promise<ApiBrandSummary[]> {
  return apiFetch<ApiBrandSummary[]>("/api/phones/brands");
}

export async function fetchBrandModels(
  brandSlug: string,
  options?: {
    series?: string;
    q?: string;
    cursor?: number | null;
    limit?: number;
  },
): Promise<ApiBrandModelsResponse> {
  const params = new URLSearchParams();
  if (options?.series && options.series !== "All models") {
    params.set("series", options.series);
  }
  if (options?.q?.trim()) {
    params.set("q", options.q.trim());
  }
  if (options?.cursor) {
    params.set("cursor", String(options.cursor));
  }
  if (options?.limit) {
    params.set("limit", String(options.limit));
  }
  const qs = params.toString();
  return apiFetch<ApiBrandModelsResponse>(
    `/api/phones/brands/${encodeURIComponent(brandSlug)}/models${qs ? `?${qs}` : ""}`,
  );
}

export async function searchGlobalPhones(
  query: string,
  limit = 16,
): Promise<{ query: string; models: ApiGlobalSearchModel[] }> {
  const params = new URLSearchParams({
    q: query.trim(),
    limit: String(limit),
  });
  return apiFetch<{ query: string; models: ApiGlobalSearchModel[] }>(
    `/api/phones/search?${params.toString()}`,
  );
}

export async function fetchModelDetail(
  brandSlug: string,
  modelSlug: string,
): Promise<ApiModelDetailResponse> {
  return apiFetch<ApiModelDetailResponse>(
    `/api/phones/brands/${encodeURIComponent(brandSlug)}/models/${encodeURIComponent(modelSlug)}`,
  );
}

export async function loginWithPhone(
  countryCode: string,
  phoneNumber: string,
): Promise<ApiPhoneLoginResponse> {
  return apiFetch<ApiPhoneLoginResponse>("/api/auth/phone-login", {
    method: "POST",
    body: JSON.stringify({ countryCode, phoneNumber }),
  });
}

export async function createQuote(payload: {
  countryCode: string;
  phoneNumber: string;
  brandSlug: string;
  modelSlug: string;
  variantSlug: string;
  screenCondition: string;
  batteryHealth: string;
  hasBoxAndCharger: boolean;
  hasBill: boolean;
}): Promise<ApiQuoteItem> {
  return apiFetch<ApiQuoteItem>("/api/quotes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchQuotesByPhone(
  countryCode: string,
  phoneNumber: string,
): Promise<ApiQuoteItem[]> {
  const params = new URLSearchParams({
    countryCode,
    phone: phoneNumber,
  });
  return apiFetch<ApiQuoteItem[]>(`/api/quotes?${params.toString()}`);
}
