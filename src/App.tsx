import { useState, useEffect, useMemo } from "react";
import type { Project, Category, SortField, SortOrder } from "./types/project";
import { fetchProjects } from "./services/projectService";
import { applyFilters } from "./utils/projectHelpers";
import "./index.css";

// UI Bileşenleri
import Card from "./components/ui/Card";
import Alert from "./components/ui/Alert";
import Input from "./components/ui/Input"; 
import Button from "./components/ui/Button";

export default function App() {
  //--- STATE ---
  const [projects, setProjects] = useState<Project[]>([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [sortField, setSortField] = useState<SortField>("year");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //--- VERİ ÇEKME ---
  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProjects();
        setProjects(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Projeler yüklenirken bir hata oluştu.");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  //--- TÜRETİLMİŞ VERİ (MEMOIZATION) ---
  const filtered = useMemo(() => {
    return applyFilters(projects, search, category, sortField, sortOrder);
  }, [projects, search, category, sortField, sortOrder]);

  const categories: (Category | "all")[] = ["all", "frontend", "fullstack", "backend"];

  //--- UI ---
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="p-8 max-w-6xl mx-auto">
        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold mb-4 dark:text-white">Projelerim</h1>
          <p className="text-gray-600 dark:text-gray-400">Üzerinde çalıştığım çalışmaların listesi</p>
        </header>

        {/* HATA DURUMU */}
        {error && (
          <div className="mb-6">
            <Alert variant="error">{error}</Alert>
          </div>
        )}

        {/* FİLTRELER PANELİ */}
        <div className="flex flex-col md:flex-row flex-wrap gap-4 mb-10 items-end bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-100 dark:border-gray-700">
          
          {/* Arama Inputu */}
          <div className="flex-1 w-full min-w-[250px]">
            <label htmlFor="search-input" className="block text-sm font-medium mb-2 dark:text-gray-300">Proje Ara</label>
            <Input 
              id="search-input"
              placeholder="Başlık veya teknoloji ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full"
            />
          </div>

          {/* Kategori Filtresi */}
          <div className="w-full md:w-auto">
            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Kategori</label>
            <div className="flex gap-2 flex-wrap">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={category === cat ? "primary" : "secondary"}
                  onClick={() => setCategory(cat)}
                  className="capitalize"
                >
                  {cat === "all" ? "Tümü" : cat}
                </Button>
              ))}
            </div>
          </div>

          {/* Sıralama Seçenekleri */}
          <div className="w-full md:w-auto">
            <label className="block text-sm font-medium mb-2 dark:text-gray-300">Sırala</label>
            <div className="flex gap-2">
              <select
                value={sortField}
                onChange={(e) => setSortField(e.target.value as SortField)}
                className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm dark:bg-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              >
                <option value="year">Yıl</option>
                <option value="title">Başlık</option>
              </select>

              <Button 
                onClick={() => setSortOrder(o => o === "asc" ? "desc" : "asc")}
                variant="secondary"
                title="Sıralama Yönünü Değiştir"
              >
                {sortOrder === "asc" ? "↑ Artan" : "↓ Azalan"}
              </Button>
            </div>
          </div>
        </div>

        {/* YÜKLENİYOR DURUMU */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(n => (
              <div key={n} className="h-64 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-2xl" />
            ))}
          </div>
        )}

        {/* PROJE LİSTESİ */}
        {!loading && !error && (
          <>
            {filtered.length === 0 ? (
              <div className="text-center py-20 bg-gray-50 dark:bg-gray-800/30 rounded-3xl border-2 border-dashed border-gray-200 dark:border-gray-700">
                <span className="text-4xl mb-4 block">🔍</span>
                <p className="text-gray-500 dark:text-gray-400 font-medium">
                  Eşleşen proje bulunamadı. Lütfen farklı bir filtre deneyin.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filtered.map((project) => (
                  <Card 
                    key={project.id} 
                    title={project.title} 
                    image={project.image || "https://via.placeholder.com/400x250?text=Proje+Gorseli"}
                  >
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.map((t) => (
                        <span key={t} className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 text-[11px] font-bold rounded-md uppercase tracking-wider">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 text-[11px] font-semibold text-gray-400 uppercase tracking-widest">
                      <span>📅 {project.year}</span>
                      <span className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                        {project.category}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {/* SONUÇ SAYISI */}
            <div className="mt-12 text-center text-sm text-gray-500 border-t border-gray-100 dark:border-gray-800 pt-6">
              Toplam <strong>{projects.length}</strong> projeden <strong>{filtered.length}</strong> tanesi gösteriliyor.
            </div>
          </>
        )}
      </div>
    </div>
  );
}