import type { ReqProjectCreate } from "~/apis/ProjectApi/dto/req-project-create";
import type { ReqProjectEdit } from "~/apis/ProjectApi/dto/req-project-edit";
import { axiosClient } from "~/configs/AxiosClient";
import type { PaginationApi } from "~/types/PaginationApi";
import type { Project } from "~/types/Project";
import type { ResponseApi } from "~/types/ResponseApi";

const END_POINT = "/project/admin";

export const projectApi = {
  async getProjects(): Promise<ResponseApi<PaginationApi<Project[]>>> {
    const result = await axiosClient.get<ResponseApi<PaginationApi<Project[]>>>(
      `${END_POINT}/get-all`
    );
    return result;
  },

  async getDetailProject(id: number): Promise<ResponseApi<Project>> {
    const result = await axiosClient.get<ResponseApi<Project>>(
      `${END_POINT}/get/${id}`
    );
    return result;
  },

  async createProject(data: ReqProjectCreate): Promise<ResponseApi<Project>> {
    const result = await axiosClient.post<ResponseApi<Project>>(
      `${END_POINT}/create`,
      data
    );
    return result;
  },

  async updateProject(id: number, data: ReqProjectEdit): Promise<ResponseApi<Project>> {
    const result = await axiosClient.put<ResponseApi<Project>>(
      `${END_POINT}/update/${id}`,
      data
    );
    return result;
  },

  async deleteProject(id: number): Promise<ResponseApi<void>> {
    const result = await axiosClient.delete<ResponseApi<void>>(
      `${END_POINT}/delete/${id}`
    );
    return result;
  },
};
