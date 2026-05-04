import { useState } from "react";
import type {
  CreateContentRequest,
  Category,
  Folder,
} from "../model/contents.model";

interface Props {
  categories: Category[];
  folders: Folder[];
  onSave: (data: CreateContentRequest) => void;
  onClose: () => void;
}

export default function CreateContentModal({
  categories,
  folders,
  onSave,
  onClose,
}: Props) {
  const [name, setName] = useState("");
  const [type, setType] = useState<"image" | "video" | "">("");
  const [url, setUrl] = useState("");
  const [categoryId, setCategoryId] = useState<number | undefined>();
  const [folderId, setFolderId] = useState<number | undefined>();
  const [hasAudio, setHasAudio] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "El nombre es requerido";
    if (!type) newErrors.type = "El tipo es requerido";
    if (!url.trim()) newErrors.url = "La URL es requerida";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const payload: CreateContentRequest = {
      name,
      type: type as "image" | "video",
      url,
      category_id: categoryId,
      folder_id: folderId,
      has_audio: type === "video" ? hasAudio : undefined,
    };

    onSave(payload);
  };

  return (
    <div>
      <h2>Agregar contenido</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Nombre *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div>
          <label>Tipo *</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value as "image" | "video")}
          >
            <option value="">Seleccionar tipo...</option>
            <option value="image">Imagen</option>
            <option value="video">Video</option>
          </select>
          {errors.type && <p style={{ color: "red" }}>{errors.type}</p>}
        </div>

        <div>
          <label>URL del archivo *</label>
          <input
            type="text"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
          {errors.url && <p style={{ color: "red" }}>{errors.url}</p>}
        </div>

        <div>
          <label>Categoría</label>
          <select
            value={categoryId || ""}
            onChange={(e) => setCategoryId(Number(e.target.value) || undefined)}
          >
            <option value="">Sin categoría</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Carpeta</label>
          <select
            value={folderId || ""}
            onChange={(e) => setFolderId(Number(e.target.value) || undefined)}
          >
            <option value="">Sin carpeta</option>
            {folders.map((folder) => (
              <option key={folder.id} value={folder.id}>
                {folder.name}
              </option>
            ))}
          </select>
        </div>

        {/* Solo visible si el tipo es video */}
        {type === "video" && (
          <div>
            <label>
              <input
                type="checkbox"
                checked={hasAudio}
                onChange={(e) => setHasAudio(e.target.checked)}
              />
              ¿Tiene audio?
            </label>
          </div>
        )}

        <button type="submit">Guardar</button>
        <button type="button" onClick={onClose}>
          Cancelar
        </button>
      </form>
    </div>
  );
}
