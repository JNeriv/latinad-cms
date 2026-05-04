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
    onSave({
      name,
      type: type as "image" | "video",
      url,
      category_id: categoryId,
      folder_id: folderId,
      has_audio: type === "video" ? hasAudio : undefined,
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4">
      <div className="bg-gray-900 border border-gray-700 rounded-lg w-full max-w-md">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700">
          <h2 className="text-white font-semibold text-lg">
            Agregar contenido
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-xl"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-4 space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Nombre <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ej: Banner verano 2025"
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 text-sm"
            />
            {errors.name && (
              <p className="text-red-400 text-xs mt-1">{errors.name}</p>
            )}
          </div>

          {/* Tipo */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              Tipo <span className="text-red-400">*</span>
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as "image" | "video")}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-300 focus:outline-none focus:border-indigo-500 text-sm"
            >
              <option value="">Seleccionar tipo...</option>
              <option value="image">Imagen</option>
              <option value="video">Video</option>
            </select>
            {errors.type && (
              <p className="text-red-400 text-xs mt-1">{errors.type}</p>
            )}
          </div>

          {/* URL */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">
              URL del archivo <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 text-sm"
            />
            {errors.url && (
              <p className="text-red-400 text-xs mt-1">{errors.url}</p>
            )}
          </div>

          {/* Categoría y Carpeta */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Categoría
              </label>
              <select
                value={categoryId || ""}
                onChange={(e) =>
                  setCategoryId(Number(e.target.value) || undefined)
                }
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-300 focus:outline-none focus:border-indigo-500 text-sm"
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
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Carpeta
              </label>
              <select
                value={folderId || ""}
                onChange={(e) =>
                  setFolderId(Number(e.target.value) || undefined)
                }
                className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-md text-gray-300 focus:outline-none focus:border-indigo-500 text-sm"
              >
                <option value="">Sin carpeta</option>
                {folders.map((folder) => (
                  <option key={folder.id} value={folder.id}>
                    {folder.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Has audio — solo si es video */}
          {type === "video" && (
            <div className="flex items-center gap-2">
              <input
                id="hasAudio"
                type="checkbox"
                checked={hasAudio}
                onChange={(e) => setHasAudio(e.target.checked)}
                className="w-4 h-4 accent-indigo-500"
              />
              <label htmlFor="hasAudio" className="text-sm text-gray-300">
                🔊 ¿Tiene audio?
              </label>
            </div>
          )}

          {/* Botones */}
          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-gray-400 hover:text-white border border-gray-700 rounded-md hover:border-gray-500 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-semibold bg-indigo-500 hover:bg-indigo-400 text-white rounded-md transition-colors"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
