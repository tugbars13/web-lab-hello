import { useState, useEffect, useMemo } from "react";
import type { Project, Category, SortField, SortOrder } from "./types/project";
import { fetchProjects } from "./services/projectService";
import { applyFilters } from "./utils/projectHelpers";

// Not: Component'lerinin (Card, Input vb.) doğru export edildiğinden emin ol.
import Card from "./components/Card";
import Alert from "./components/Alert";
// Eğer Input ve Button dosyaların da components içindeyse (görüntüde görünmüyor):
import Input from "./components/Input"; 
import Button from "./components/Button";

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
        setError(err instanceof Error ? err.message : "Bilinmeyen hata");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  //--- TÜRETİLMİŞ (DERIVED) VERİ ---
  // Arama veya filtre değiştiğinde gereksiz hesaplamayı önlemek için useMemo kullandık.
  const filtered = useMemo(() => {
    return applyFilters(projects, search, category, sortField, sortOrder);
  }, [projects, search, category, sortField, sortOrder]);

  const categories: (Category | "all")[] = ["all", "frontend", "fullstack", "backend"];

  //--- UI ---
  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Projelerim</h1>

      {/* HATA DURUMU */}
      {error && <Alert variant="error">{error}</Alert>}

      {/* FİLTRELER */}
      <div className="flex flex-wrap gap-4 mb-8 items-end">
        <div className="flex-1 min-w-[200px]">
          <Input 
            id="search-input" // Bunu eklediğinde hata gidecektir
            placeholder="Proje ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            />
        </div>

        <div className="flex gap-2">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={category === cat ? "primary" : "secondary"}
              onClick={() => setCategory(cat)}
            >
              {cat === "all" ? "Tümü" : cat}
            </Button>
          ))}
        </div>

        <select
          value={sortField}
          onChange={(e) => setSortField(e.target.value as SortField)}
          className="border rounded-lg px-3 py-2 dark:bg-gray-800 dark:text-white"
        >
          <option value="year">Yıl</option>
          <option value="title">Başlık</option>
        </select>

        <Button onClick={() => setSortOrder(o => o === "asc" ? "desc" : "asc")}>
          {sortOrder === "asc" ? "A-Z / Eskiden Yeniye" : "Z-A / Yeniden Eskiye"}
        </Button>
      </div>

      {/* YÜKLENİYOR */}
      {loading && <div className="text-center py-10">Yükleniyor...</div>}

      {/* PROJE LİSTESİ */}
      {!loading && (
        <>
          {filtered.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              Eşleşen proje bulunamadı.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <Card key={project.id} title={project.title} image={project.image}>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-500">
                    {project.year} · {project.category.toUpperCase()}
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* SONUÇ SAYISI */}
          <div className="mt-8 text-sm text-gray-500 border-t pt-4">
            {filtered.length} / {projects.length} proje gösteriliyor
          </div>
        </>
      )}
    </div>
  );
}