import type { ReqProjectCategoryCreate } from "~/apis/ProjectCategoryApi/dto/req-project-category-create";
import { axiosClient } from "~/configs/AxiosClient";
import type { PaginationApi } from "~/types/PaginationApi";
import type { ProjectCategory } from "~/types/ProjectCategory";
import type { ResponseApi } from "~/types/ResponseApi";

const END_POINT = "/project-category/admin";

export const projectCategoryApi = {
  async getProjectCategories(): Promise<
    ResponseApi<PaginationApi<ProjectCategory[]>>
  > {
    const result = await axiosClient.get<
      ResponseApi<PaginationApi<ProjectCategory[]>>
    >(`${END_POINT}/get-all`);
    return result;
  },

  async createProjectCategory(
    data: ReqProjectCategoryCreate
  ): Promise<ResponseApi<ProjectCategory>> {
    const result = await axiosClient.post<ResponseApi<ProjectCategory>>(
      `${END_POINT}/create`,
      data
    );
    return result;
  },

  async updateProjectCategory(
    id: number,
    data: ReqProjectCategoryCreate
  ): Promise<ResponseApi<ProjectCategory>> {
    const result = await axiosClient.put<ResponseApi<ProjectCategory>>(
      `${END_POINT}/update/${id}`,
      data
    );
    return result;
  },

  async detailProjectCategory(
    id: number
  ): Promise<ResponseApi<ProjectCategory>> {
    const result = await axiosClient.get<ResponseApi<ProjectCategory>>(
      `${END_POINT}/get-detail/${id}`
    );
    return result;
  },

  async deleteProjectCategory(id: number): Promise<ResponseApi<null>> {
    const result = await axiosClient.delete<ResponseApi<null>>(
      `${END_POINT}/delete/${id}`
    );
    return result;
  },
};
