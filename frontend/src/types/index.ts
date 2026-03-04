export interface Category {
  id: number;
  name: string;
  slug: string;
  parent: number | null;
  level: number;
  description: string;
  image: string | null;
  is_active: boolean;
  children_count: number;
  products_count: number;
  full_path: string;
  children?: Category[];
}

export interface Brand {
  id: number;
  name: string;
  slug: string;
}

export interface ProductImage {
  id: number;
  image: string;
  alt: string;
  is_main: boolean;
  sort_order: number;
}

export interface ProductList {
  id: number;
  articul: string;
  name: string;
  category: number | null;
  category_name: string | null;
  brand_name: string | null;
  main_image: ProductImage | null;
  price_type: "request" | "fixed" | "price_list";
  price: string | null;
  price_display: string;
  unit: string;
  in_stock: boolean;
  is_featured: boolean;
  length_mm: string | null;
  width_mm: string | null;
  thickness_mm: string | null;
  steel_grade: string;
}

export interface Breadcrumb {
  id: number;
  name: string;
  slug: string;
}

export interface ProductDetail extends ProductList {
  category: Category | null;
  brand: Brand | null;
  prefix: string;
  description: string;
  images: ProductImage[];
  diameter_mm: string | null;
  weight_kg: string | null;
  coating: string;
  specs: Record<string, string | number>;
  stock_info: string;
  pdf_spec: string | null;
  related_products: ProductList[];
  breadcrumbs: Breadcrumb[];
  created_at: string;
  updated_at: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface LeadFormData {
  name: string;
  company?: string;
  phone: string;
  email?: string;
  message?: string;
  product?: number;
}
