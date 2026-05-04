import type {
  ContentsFilters as Filters,
  Category,
  Folder,
} from "../model/contents.model";

interface Props {
  filters: Filters;
  categories: Category[];
  folders: Folder[];
  onChange: (filters: Filters) => void;
}

export default function ContentsFilters({
  filters,
  categories,
  folders,
  onChange,
}: Props) {
  return (
    <div className="flex flex-wrap gap-3 p-4 bg-gray-800 rounded-lg border border-gray-700">
      {/* Búsqueda por nombre */}
      <div className="relative flex-1 min-w-[200px]">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>
        <input
          type="text"
          placeholder="Buscar por nombre..."
          value={filters.search || ""}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          className="w-full pl-9 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-300 placeholder-gray-500 focus:outline-none focus:border-indigo-500 text-sm"
        />
      </div>

      {/* Filtro por tipo */}
      <select
        value={filters.type || ""}
        onChange={(e) =>
          onChange({ ...filters, type: e.target.value as Filters["type"] })
        }
        className="px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-300 focus:outline-none focus:border-indigo-500 text-sm"
      >
        <option value="">Todos los tipos</option>
        <option value="image">Imagen</option>
        <option value="video">Video</option>
        <option value="archived">Archivado</option>
      </select>

      {/* Filtro por categoría */}
      <select
        value={filters.category_id || ""}
        onChange={(e) =>
          onChange({
            ...filters,
            category_id: Number(e.target.value) || undefined,
          })
        }
        className="px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-300 focus:outline-none focus:border-indigo-500 text-sm"
      >
        <option value="">Todas las categorías</option>
        {categories.map((cat) => (
          <option key={cat.id} value={cat.id}>
            {cat.name}
          </option>
        ))}
      </select>

      {/* Filtro por carpeta */}
      <select
        value={filters.folder_id || ""}
        onChange={(e) =>
          onChange({
            ...filters,
            folder_id: Number(e.target.value) || undefined,
          })
        }
        className="px-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-gray-300 focus:outline-none focus:border-indigo-500 text-sm"
      >
        <option value="">Todas las carpetas</option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>

      {/* Limpiar filtros */}
      <button
        onClick={() => onChange({})}
        className="px-3 py-2 text-sm text-gray-400 hover:text-white border border-gray-700 rounded-md hover:border-gray-500 transition-colors"
      >
        Limpiar
      </button>
    </div>
  );
}
