export interface Content {
  id: number;
  name: string;
  type: "image" | "video";
  url: string;
  category_id: number;
  folder_id: number;
  created_at: string;
  archived: boolean;
  has_audio: boolean;
}

export interface Category {
  id: number;
  name: string;
}

export interface Folder {
  id: number;
  name: string;
  parent_id: number | null;
}

export interface ContentsResponse {
  total: number;
  items: Content[];
}

export interface MockDataResponse {
  contents: Content[];
  categories: Category[];
  folders: Folder[];
}

export interface ContentsFilters {
  type?: "image" | "video" | "archived";
  category_id?: number;
  folder_id?: number;
  search?: string;
}

export interface CreateContentRequest {
  name: string;
  type: "image" | "video";
  url: string;
  category_id?: number;
  folder_id?: number;
  has_audio?: boolean;
}
