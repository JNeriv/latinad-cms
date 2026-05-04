import { useState, useEffect } from "react";
import {
  getContents,
  getMockData,
  createContent,
  archiveContents,
  deleteContent,
} from "../contents.service";
import type {
  Content,
  Category,
  Folder,
  ContentsFilters as FiltersType,
  CreateContentRequest,
} from "../model/contents.model";
import ContentsTable from "../components/ContentsTable";
import ContentsFilters from "../components/ContentsFilters";
import CreateContentModal from "../components/CreateContentModal";

export default function ContentsPage() {
  const [contents, setContents] = useState<Content[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [filters, setFilters] = useState<FiltersType>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  useEffect(() => {
    getMockData().then((data) => {
      setCategories(data.categories);
      setFolders(data.folders);
    });
  }, []);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getContents(filters)
      .then((data) => setContents(data.items))
      .catch(() => setError("Error al cargar los contenidos"))
      .finally(() => setLoading(false));
  }, [filters]);

  // Bonus: archivado masivo
  const handleToggleSelect = (id: number) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id],
    );
  };

  const handleArchive = async () => {
    if (selectedIds.length === 0) return;
    try {
      await archiveContents(selectedIds);
      setContents((prev) => prev.filter((c) => !selectedIds.includes(c.id)));
      setSelectedIds([]);
    } catch {
      alert("Error al archivar los contenidos");
    }
  };

  // Bonus: eliminar contenido.
  const handleDelete = async (id: number) => {
    if (!confirm("¿Estás seguro que querés eliminar este contenido?")) return;
    try {
      await deleteContent(id);
      setContents((prev) => prev.filter((c) => c.id !== id));
    } catch {
      alert("Error al eliminar el contenido");
    }
  };

  const handleCreate = async (payload: CreateContentRequest) => {
    try {
      const newContent = await createContent(payload);
      setContents((prev) => [newContent, ...prev]);
      setShowModal(false);
    } catch {
      alert("Error al crear el contenido");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-white">Contenidos</h1>
        {selectedIds.length > 0 && (
          <button
            onClick={handleArchive}
            className="px-4 py-2 text-sm font-semibold bg-yellow-600 hover:bg-yellow-500 text-white rounded-md transition-colors"
          >
            Archivar seleccionados ({selectedIds.length})
          </button>
        )}
      </div>

      {/* Filtros */}
      <div className="mb-4">
        <ContentsFilters
          filters={filters}
          categories={categories}
          folders={folders}
          onChange={setFilters}
        />
      </div>

      {/* Estados */}
      {loading && <p className="text-gray-400 text-sm">Cargando...</p>}
      {error && <p className="text-red-400 text-sm">{error}</p>}
      {!loading && !error && contents.length === 0 && (
        <p className="text-gray-400 text-sm">No hay contenidos para mostrar.</p>
      )}

      {/* Tabla */}
      {!loading && !error && contents.length > 0 && (
        <ContentsTable
          contents={contents}
          categories={categories}
          folders={folders}
          selectedIds={selectedIds}
          onToggleSelect={handleToggleSelect}
          onDelete={handleDelete}
        />
      )}

      {/* Botón agregar*/}
      <div className="mt-4 flex justify-end">
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white rounded-md transition-colors"
        >
          + Agregar contenido
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <CreateContentModal
          categories={categories}
          folders={folders}
          onSave={handleCreate}
          onClose={() => setShowModal(false)}
        />
      )}
    </div>
  );
}
