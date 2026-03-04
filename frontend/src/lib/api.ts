import axios from "axios";
import type {
  Category,
  Brand,
  ProductList,
  ProductDetail,
  PaginatedResponse,
  LeadFormData,
} from "@/types";

const BASE_URL =
  typeof window === "undefined"
    ? process.env.NEXT_PUBLIC_API_URL || "http://backend:8000/api"
    : process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { "Content-Type": "application/json" },
});

// ── Категории ──────────────────────────────────

export async function getCategoryTree(): Promise<Category[]> {
  const { data } = await api.get<Category[]>("/categories/tree/");
  return data;
}

export async function getCategoryBySlug(slug: string): Promise<Category> {
  const { data } = await api.get<Category>(`/categories/${slug}/`);
  return data;
}

// ── Товары ─────────────────────────────────────

export interface ProductQueryParams {
  page?: number;
  category?: string;
  brand?: string;
  in_stock?: boolean;
  price_min?: number;
  price_max?: number;
  length_min?: number;
  length_max?: number;
  thickness_min?: number;
  thickness_max?: number;
  steel_grade?: string;
  ordering?: string;
}

export async function getProducts(
  params: ProductQueryParams = {}
): Promise<PaginatedResponse<ProductList>> {
  const { data } = await api.get<PaginatedResponse<ProductList>>("/products/", { params });
  return data;
}

export async function getProductByArticul(articul: string): Promise<ProductDetail> {
  const { data } = await api.get<ProductDetail>(`/products/${articul}/`);
  return data;
}

export async function searchProducts(
  q: string,
  page = 1
): Promise<PaginatedResponse<ProductList>> {
  const { data } = await api.get<PaginatedResponse<ProductList>>("/products/search/", {
    params: { q, page },
  });
  return data;
}

export async function getFeaturedProducts(): Promise<ProductList[]> {
  const { data } = await api.get<ProductList[]>("/products/featured/");
  return data;
}

// ── Заявки ─────────────────────────────────────

export async function submitLead(form: LeadFormData) {
  const { data } = await api.post("/leads/", form);
  return data;
}

// ── Бренды ─────────────────────────────────────

export async function getBrands(): Promise<Brand[]> {
  const { data } = await api.get<Brand[]>("/brands/");
  return data;
}
