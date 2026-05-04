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
    <div>
      {/* Búsqueda por nombre */}
      <input
        type="text"
        placeholder="Buscar por nombre..."
        value={filters.search || ""}
        onChange={(e) => onChange({ ...filters, search: e.target.value })}
      />

      {/* Filtro por tipo */}
      <select
        value={filters.type || ""}
        onChange={(e) =>
          onChange({ ...filters, type: e.target.value as Filters["type"] })
        }
      >
        <option value="">Todos</option>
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
      >
        <option value="">Todas las carpetas</option>
        {folders.map((folder) => (
          <option key={folder.id} value={folder.id}>
            {folder.name}
          </option>
        ))}
      </select>

      {/* Limpiar filtros */}
      <button onClick={() => onChange({})}>Limpiar filtros</button>
    </div>
  );
}
