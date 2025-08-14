import type { ReqCreateSystemConfig } from "~/apis/SystemBasicConfigApi/dto/req-create-system-config";
import type { ReqEditSystemConfig } from "~/apis/SystemBasicConfigApi/dto/req-update-system-config";
import { axiosClient } from "~/configs/AxiosClient";
import type { ResponseApi } from "~/types/ResponseApi";
import type { SystemConfig } from "~/types/SystemConfig";

const END_POINT = "/system-config";

export const systemConfigApi = {
  async getSystemBasicConfig(): Promise<ResponseApi<SystemConfig[]>> {
    const result = await axiosClient.get<ResponseApi<SystemConfig[]>>(
      `${END_POINT}`
    );
    return result;
  },
  async updateSystemBasicConfig(
    id: number,
    reqData: ReqEditSystemConfig
  ): Promise<ResponseApi<SystemConfig>> {
    const result = await axiosClient.put<ResponseApi<SystemConfig>>(
      `${END_POINT}/update/${id}`,
      reqData
    );
    return result;
  },

  async getSystemBasicConfigDetail(
    id: number
  ): Promise<ResponseApi<SystemConfig>> {
    const result = await axiosClient.get<ResponseApi<SystemConfig>>(
      `${END_POINT}/${id}`
    );
    return result;
  },

  async createSystemBasicConfig(
    reqData: ReqCreateSystemConfig
  ): Promise<ResponseApi<SystemConfig>> {
    const result = await axiosClient.post<ResponseApi<SystemConfig>>(
      `${END_POINT}/create`,
      reqData
    );
    return result;
  },
};
