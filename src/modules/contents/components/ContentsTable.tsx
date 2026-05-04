import type { Content, Category, Folder } from "../model/contents.model";

interface Props {
  contents: Content[];
  categories: Category[];
  folders: Folder[];
  selectedIds: number[];
  onToggleSelect: (id: number) => void;
  onDelete: (id: number) => void;
}

export default function ContentsTable({
  contents,
  categories,
  folders,
  selectedIds,
  onToggleSelect,
  onDelete,
}: Props) {
  const getCategoryName = (id: number) => {
    return categories.find((c) => c.id === id)?.name || "—";
  };

  const getFolderName = (id: number) => {
    return folders.find((f) => f.id === id)?.name || "—";
  };

  const getTypeIcon = (type: string) => {
    if (type === "image") return "🖼️";
    if (type === "video") return "▶️";
    return "📄";
  };

  return (
    <div className="relative overflow-x-auto rounded-lg border border-gray-700">
      <table className="w-full text-sm text-left text-gray-300">
        <thead className="text-sm text-gray-400 bg-gray-800 border-b border-gray-700">
          <tr>
            <th className="px-4 py-3"></th>
            <th className="px-6 py-3 font-medium">Nombre</th>
            <th className="px-6 py-3 font-medium">Tipo</th>
            <th className="px-6 py-3 font-medium">Carpeta</th>
            <th className="px-6 py-3 font-medium">Categoría</th>
            <th className="px-6 py-3 font-medium">Fecha de creación</th>
            <th className="px-6 py-3 font-medium">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {contents.map((item) => (
            <tr
              key={item.id}
              className="bg-gray-900 border-b border-gray-700 hover:bg-gray-800 transition-colors"
            >
              <td className="px-4 py-4">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(item.id)}
                  onChange={() => onToggleSelect(item.id)}
                  className="w-4 h-4 accent-indigo-500"
                />
              </td>
              <td className="px-6 py-4 font-medium text-white whitespace-nowrap">
                <span className="mr-2">{getTypeIcon(item.type)}</span>
                {item.name}
              </td>
              <td className="px-6 py-4 capitalize">{item.type}</td>
              <td className="px-6 py-4">{getFolderName(item.folder_id)}</td>
              <td className="px-6 py-4">{getCategoryName(item.category_id)}</td>
              <td className="px-6 py-4">{item.created_at}</td>
              <td className="px-6 py-4">
                <button
                  onClick={() => onDelete(item.id)}
                  className="text-red-400 hover:text-red-300 transition-colors"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
