import { useState, useEffect, useMemo } from "react";
import type { Project, Category, SortField, SortOrder } from "../../types/project";
import { fetchProjects } from "../../services/projectService";
import { applyFilters } from "../../utils/projectHelpers";
import ProjectFilter from "../forms/ProjectFilter";
import Card from "../ui/Card";

export default function ProjectList() {
  // --- State Yönetimi ---
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sortField, setSortField] = useState<SortField>("year");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // --- Veri Çekme (Side Effect) ---
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Bilinmeyen hata oluştu");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // --- Filtreleme ve Sıralama (Performans için useMemo) ---
  const filtered = useMemo(
    () => applyFilters(projects, search, category, sortField, sortOrder),
    [projects, search, category, sortField, sortOrder]
  );

  return (
    <section id="projects" className="py-12 max-w-6xl mx-auto px-4">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-2 dark:text-white">Projelerim</h2>
        <p className="text-gray-600 dark:text-gray-400">Üzerinde çalıştığım projeler</p>
      </div>

      {/* --- Hata Durumu --- */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center my-6">
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="text-sm font-semibold underline mt-2 hover:text-red-800"
          >
            Tekrar dene
          </button>
        </div>
      )}

      {/* --- Filtre Paneli --- */}
      {!loading && !error && (
        <ProjectFilter
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          sortField={sortField}
          onSortFieldChange={setSortField}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          resultCount={filtered.length}
          totalCount={projects.length}
        />
      )}

      {/* --- Yükleniyor Durumu (Skeleton/Spinner) --- */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-xl" />
          ))}
        </div>
      )}

      {/* --- Boş Durum --- */}
      {!loading && !error && filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl">Eşleşen proje bulunamadı.</p>
        </div>
      )}

      {/* --- Proje Listesi (Grid) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {!loading && !error && filtered.map((project) => (
          <Card key={project.id} className="group overflow-hidden flex flex-col h-full">
            {/* Görsel Alanı */}
            <div className="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-4xl group-hover:scale-105 transition-transform duration-300">
              {project.image ? <img src={project.image} alt={project.title} className="w-full h-full object-cover" /> : "💻"}
            </div>

            {/* İçerik Alanı */}
            <div className="p-5 flex flex-col flex-grow">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-xl group-hover:text-blue-600 transition-colors dark:text-white">
                  {project.title}
                </h3>
                {project.featured && (
                  <span className="bg-yellow-100 text-yellow-700 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase">
                    Öne Çıkan
                  </span>
                )}
              </div>

              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Teknolojiler */}
              <div className="flex flex-wrap gap-2 mt-auto mb-4">
                {project.tech.map((t) => (
                  <span key={t} className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-xs px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>

              {/* Alt Bilgi */}
              <div className="text-xs text-gray-400 border-t pt-3 flex justify-between">
                <span>{project.year}</span>
                <span className="capitalize">{project.category}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}