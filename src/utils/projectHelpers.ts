import type { 
  Project, Category, SortField, SortOrder 
} from "../types/project";

//--- Arama filtresi ---
export function filterBySearch(
  projects: Project[],
  query: string
): Project[] {
  if (!query.trim()) return projects;

  const lower = query.toLowerCase();
  return projects.filter(p =>
    p.title.toLowerCase().includes(lower) ||
    p.description.toLowerCase().includes(lower) ||
    p.tech.some(t => t.toLowerCase().includes(lower))
  );
}

//--- Kategori filtresi ---
export function filterByCategory(
  projects: Project[],
  category: Category | "all"
): Project[] {
  if (category === "all") return projects;
  return projects.filter(p => p.category === category);
}

//--- Sıralama ---
export function sortProjects(
  projects: Project[],
  field: SortField,
  order: SortOrder
): Project[] {
  // Orijinal diziyi bozmamak için kopyasını alıyoruz
  const sorted = [...projects].sort((a, b) => {
    let comparison = 0;
    
    if (field === "year") {
      comparison = a.year - b.year;
    } else {
      // Türkçe karakter desteği ile alfabetik sıralama
      comparison = a.title.localeCompare(b.title, "tr");
    }

    return order === "asc" ? comparison : -comparison;
  });

  return sorted;
}

//--- Hepsini Birleştir ---
export function applyFilters(
  projects: Project[],
  search: string,
  category: Category | "all",
  sortField: SortField,
  sortOrder: SortOrder
): Project[] {
  let result = filterBySearch(projects, search);
  result = filterByCategory(result, category);
  result = sortProjects(result, sortField, sortOrder);
  
  return result;
}