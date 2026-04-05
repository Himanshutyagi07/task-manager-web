import api from "@/lib/axios";
import { PaginatedResponse, ApiResponse, Task } from "@/types";

export interface FetchTasksParams {
  page?: number;
  limit?: number;
  status?: "true" | "false" | string;
  search?: string;
}

export const fetchTasks = async (params: FetchTasksParams): Promise<PaginatedResponse<Task>> => {
  const { data } = await api.get("/tasks", { params });
  return data;
};

export const getTaskById = async (id: string): Promise<ApiResponse<Task>> => {
  const { data } = await api.get(`/tasks/${id}`);
  return data;
};

export const createTask = async (title: string): Promise<ApiResponse<Task>> => {
  const { data } = await api.post("/tasks", { title });
  return data;
};

export const updateTask = async (id: string, title: string): Promise<ApiResponse<Task>> => {
  const { data } = await api.patch(`/tasks/${id}`, { title });
  return data;
};

export const toggleTask = async (id: string): Promise<ApiResponse<Task>> => {
  const { data } = await api.patch(`/tasks/${id}/toggle`);
  return data;
};

export const deleteTask = async (id: string): Promise<ApiResponse<null>> => {
  const { data } = await api.delete(`/tasks/${id}`);
  return data;
};
