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
    <table>
      <thead>
        <tr>
          <th></th>
          <th>Nombre</th>
          <th>Tipo</th>
          <th>Carpeta</th>
          <th>Categoría</th>
          <th>Fecha de creación</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {contents.map((item) => (
          <tr key={item.id}>
            <td>
              <input
                type="checkbox"
                checked={selectedIds.includes(item.id)}
                onChange={() => onToggleSelect(item.id)}
              />
            </td>
            <td>
              <span>{getTypeIcon(item.type)}</span>
              {item.name}
            </td>
            <td>{item.type}</td>
            <td>{getFolderName(item.folder_id)}</td>
            <td>{getCategoryName(item.category_id)}</td>
            <td>{item.created_at}</td>
            <td>
              <button onClick={() => onDelete(item.id)}>🗑️ Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
