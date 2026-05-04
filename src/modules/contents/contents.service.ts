import api from "../../shared/services/api";
import type {
  Content,
  ContentsFilters,
  ContentsResponse,
  CreateContentRequest,
  MockDataResponse,
} from "./model/contents.model";

export async function getContents(
  filters?: ContentsFilters,
): Promise<ContentsResponse> {
  const { data } = await api.get<ContentsResponse>("/api/contents", {
    params: filters,
  });
  return data;
}

export async function getMockData(): Promise<MockDataResponse> {
  const { data } = await api.get<MockDataResponse>("/api/mock-data");
  return data;
}

export async function createContent(
  payload: CreateContentRequest,
): Promise<Content> {
  const { data } = await api.post<Content>("/api/contents", payload);
  return data;
}

// Bonus: archivado masivo.
export async function archiveContents(ids: number[]): Promise<void> {
  await api.patch("/api/contents/archive", { ids });
}

// Bonus: eliminar contenido.
export async function deleteContent(id: number): Promise<void> {
  await api.delete(`/api/contents/${id}`);
}
