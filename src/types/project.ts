// Kategori tipleri
export type Category = "frontend" | "fullstack" | "backend";

// Siralama secenekleri
export type SortField = "year" | "title";
export type SortOrder = "asc" | "desc";

// Proje veri modeli
export interface Project {
  readonly id: number;
  title: string;
  description: string;
  tech: string[];
  year: number;
  category: Category;
  featured: boolean;
  image: string;
  demoUrl?: string; // Opsiyonel: Her projede olmayabilir
  sourceUrl?: string; // Opsiyonel: Her projede olmayabilir
}

// Filtre durumu (State yönetimi için)
export interface FilterState {
  search: string;
  category: Category | "all";
  sortField: SortField;
  sortOrder: SortOrder;
}